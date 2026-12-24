import { useEffect, useRef } from 'react'

const INTERACTIVE_SELECTOR =
  'a[href], button, summary, label[for], select, input, textarea, [role="button"], [data-cursor], [data-cursor-label]'

const TEXT_INPUT_SELECTOR = 'textarea, select, [contenteditable="true"], input'

type CaretDocument = Document & {
  caretRangeFromPoint?: (x: number, y: number) => Range | null
  caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null
}

/** True when (x, y) sits on a selectable text node. */
function isOverText(x: number, y: number, el: Element): boolean {
  if (getComputedStyle(el).userSelect === 'none') return false

  const doc = document as CaretDocument
  let node: Node | null = null
  let offset: number | undefined

  if (typeof doc.caretRangeFromPoint === 'function') {
    const caret = doc.caretRangeFromPoint(x, y)
    node = caret?.startContainer ?? null
    offset = caret?.startOffset
  } else if (typeof doc.caretPositionFromPoint === 'function') {
    const caret = doc.caretPositionFromPoint(x, y)
    node = caret?.offsetNode ?? null
    offset = caret?.offset
  }

  if (!node || node.nodeType !== Node.TEXT_NODE) return false
  const text = node.textContent
  if (!text || !text.trim()) return false

  const range = document.createRange()
  const start = Math.max(0, Math.min(offset ?? 0, text.length - 1))
  range.setStart(node, start)
  range.setEnd(node, start + 1)
  const rect = range.getBoundingClientRect()
  return (
    rect.width > 0 &&
    x >= rect.left - 6 &&
    x <= rect.right + 6 &&
    y >= rect.top - 6 &&
    y <= rect.bottom + 6
  )
}

/**
 * shahimim-style custom cursor:
 * a 14px square that follows the pointer, grows on interactive elements,
 * types a label beside it, flips colour over `[data-cursor-invert]` areas,
 * and becomes an orange caret over selectable text.
 *
 * Disabled on touch / coarse pointers. Reduced-motion users get instant movement.
 * Labels come from `data-cursor-label="…"` (auto: external links → "Visit", mailto → "Email").
 * `data-cursor="pill"` renders a filled pill label instead of square + text.
 */
export function useSiteCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const label = labelRef.current
    if (!wrapper || !label) return

    const root = document.documentElement
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let enabled = false
    let inside = false
    let moved = false
    let pressed = false
    let hover = false
    let textMode = false
    let nativeMode = false
    let pill = false
    let invert = false
    let targetText = ''
    let labelTarget: Element | null = null
    let measuredLabelWidth = 0
    let measuredLabelHeight = 0
    let measuredTarget: Element | null = null
    let measuredTargetRect: DOMRect | null = null
    let measuredBlockers: DOMRect[] = []
    let measuredLayoutAt = 0
    let lastX = 0
    let lastY = 0
    let currentX = 0
    let currentY = 0
    let pointerDirty = false
    let rafMove = 0
    let rafLabel = 0

    const moveFrame = () => {
      rafMove = 0
      if (!enabled) return

      const ease = reducedMotion.matches ? 1 : 0.38
      currentX += (lastX - currentX) * ease
      currentY += (lastY - currentY) * ease
      if (Math.abs(lastX - currentX) < 0.2) currentX = lastX
      if (Math.abs(lastY - currentY) < 0.2) currentY = lastY
      wrapper.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`

      if (pointerDirty) {
        pointerDirty = false
        refreshAt(lastX, lastY)
      }

      if (currentX !== lastX || currentY !== lastY) rafMove = requestAnimationFrame(moveFrame)
    }

    const scheduleMove = () => {
      if (!rafMove) rafMove = requestAnimationFrame(moveFrame)
    }

    const positionLabel = () => {
      if (!measuredLabelWidth || !measuredLabelHeight) {
        measuredLabelWidth = label.offsetWidth
        measuredLabelHeight = label.offsetHeight
      }
      const width = measuredLabelWidth
      const height = measuredLabelHeight
      if (!width || !height || !labelTarget) {
        label.dataset.hidden = 'true'
        return
      }

      if (
        labelTarget !== measuredTarget ||
        !measuredTargetRect ||
        performance.now() - measuredLayoutAt > 200
      ) {
        measuredTarget = labelTarget
        measuredTargetRect = labelTarget.getBoundingClientRect()
        measuredBlockers = Array.from(
          document.querySelectorAll<HTMLElement>('a[href], button, [role="button"], h1, h2, h3, h4'),
        )
          .filter((element) => element.getClientRects().length > 0)
          .map((element) => element.getBoundingClientRect())
        measuredLayoutAt = performance.now()
      }
      const targetRect = measuredTargetRect
      const clamp = (value: number, min: number, max: number) =>
        Math.max(min, Math.min(Math.max(min, max), value))
      const candidates = [
        { x: lastX + 24, y: lastY - height / 2 },
        { x: lastX - width - 24, y: lastY - height / 2 },
        { x: lastX - width / 2, y: lastY - height - 14 },
        { x: lastX - width / 2, y: lastY + 14 },
        {
          x: targetRect.right + 10,
          y: clamp(lastY - height / 2, targetRect.top, targetRect.bottom - height),
        },
        {
          x: targetRect.left - width - 10,
          y: clamp(lastY - height / 2, targetRect.top, targetRect.bottom - height),
        },
        {
          x: clamp(lastX - width / 2, targetRect.left, targetRect.right - width),
          y: targetRect.top - height - 8,
        },
        {
          x: clamp(lastX - width / 2, targetRect.left, targetRect.right - width),
          y: targetRect.bottom + 8,
        },
      ]
      const margin = 8
      const candidate = candidates.find(({ x, y }) => {
        if (
          x < margin ||
          y < margin ||
          x + width > window.innerWidth - margin ||
          y + height > window.innerHeight - margin
        ) {
          return false
        }
        return measuredBlockers.every((rect) =>
          x + width <= rect.left || x >= rect.right || y + height <= rect.top || y >= rect.bottom,
        )
      })

      label.dataset.hidden = candidate ? 'false' : 'true'
      if (!candidate) return
      label.style.left = `${candidate.x - lastX}px`
      label.style.top = `${candidate.y - lastY}px`
      label.style.transform = 'none'
    }

    const apply = () => {
      wrapper.dataset.visible = enabled && inside && moved && !nativeMode ? 'true' : 'false'
      wrapper.dataset.pressed = pressed ? 'true' : 'false'
      wrapper.dataset.invert = invert ? 'true' : 'false'
      wrapper.dataset.pill = pill ? 'true' : 'false'
      wrapper.dataset.text = textMode ? 'true' : 'false'
      wrapper.dataset.native = nativeMode ? 'true' : 'false'
      wrapper.style.setProperty('--sc-size', `${pill ? 0 : hover ? 22 : 14}px`)
    }

    const animateLabel = (next: string) => {
      if (next === targetText) return
      const previous = targetText
      targetText = next
      cancelAnimationFrame(rafLabel)

      if (reducedMotion.matches) {
        label.textContent = next
        measuredLabelWidth = 0
        measuredLabelHeight = 0
        positionLabel()
        return
      }
      const start = performance.now()

      if (!next) {
        const duration = Math.min(40 + 10 * previous.length, 160)
        const erase = (now: number) => {
          const progress = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - progress, 3)
          label.textContent = previous.slice(0, Math.round((1 - eased) * previous.length))
          measuredLabelWidth = 0
          measuredLabelHeight = 0
          positionLabel()
          if (progress < 1) rafLabel = requestAnimationFrame(erase)
        }
        rafLabel = requestAnimationFrame(erase)
        return
      }

      const duration = Math.min(40 + 12 * next.length, 160)
      const type = (now: number) => {
        const progress = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - progress, 3)
        label.textContent = next.slice(0, Math.round(eased * next.length))
        measuredLabelWidth = 0
        measuredLabelHeight = 0
        positionLabel()
        if (progress < 1) rafLabel = requestAnimationFrame(type)
      }
      rafLabel = requestAnimationFrame(type)
    }

    const resolveLabel = (el: Element): { text: string; pill: boolean } => {
      const labelled = el.closest<HTMLElement>('[data-cursor-label]')
      if (labelled) {
        return {
          text: (labelled.dataset.cursorLabel ?? '').trim(),
          pill: labelled.dataset.cursor === 'pill',
        }
      }
      const link = el.closest<HTMLAnchorElement>('a[href]')
      if (link) {
        const href = link.getAttribute('href') ?? ''
        if (href.startsWith('mailto:')) return { text: 'Email', pill: false }
        if (/^https?:\/\//i.test(href)) return { text: 'Visit', pill: false }
      }
      return { text: '', pill: false }
    }

    const setTextMode = (next: boolean) => {
      if (next === textMode) return
      textMode = next
      apply()
    }

    /** Re-evaluate what sits under the pointer at (px, py). */
    const refreshAt = (px: number, py: number) => {
      moved = true
      inside = true

      const el = document.elementFromPoint(px, py)
      if (!el) {
        nativeMode = false
        labelTarget = null
        setTextMode(false)
        return
      }

      invert = Boolean(el.closest('[data-cursor-invert]'))
      nativeMode = Boolean(el.closest(TEXT_INPUT_SELECTOR))
      const interactive = el.closest(INTERACTIVE_SELECTOR)

      if (nativeMode) {
        hover = false
        pill = false
        labelTarget = null
        animateLabel('')
        setTextMode(false)
      } else if (interactive) {
        hover = true
        const resolved = resolveLabel(interactive)
        pill = resolved.pill
        labelTarget = interactive
        apply()
        animateLabel(resolved.text)
        setTextMode(false)
      } else {
        hover = false
        pill = false
        labelTarget = null
        setTextMode(isOverText(px, py, el))
        animateLabel('')
      }

      apply()
      if (targetText) positionLabel()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!enabled || event.pointerType === 'touch') return
      lastX = event.clientX
      lastY = event.clientY
      if (!moved) {
        currentX = lastX
        currentY = lastY
      }
      pointerDirty = true
      scheduleMove()
    }

    // Overlays and dialogs can open under a stationary pointer after a click;
    // refresh so a stale "Read story" / "Enlarge" label doesn't float above them.
    const onClick = () => {
      if (!enabled || !moved) return
      pointerDirty = true
      scheduleMove()
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!enabled || event.pointerType === 'touch') return
      lastX = event.clientX
      lastY = event.clientY
      currentX = lastX
      currentY = lastY
      wrapper.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      pressed = true
      apply()
    }

    const onPointerUp = () => {
      if (!enabled) return
      pressed = false
      apply()
    }

    const onLeave = () => {
      if (!enabled) return
      inside = false
      apply()
    }

    const onEnter = () => {
      if (!enabled) return
      inside = true
      apply()
    }

    const syncEnabled = () => {
      enabled = finePointer.matches
      root.classList.toggle('has-custom-cursor', enabled)

      if (!enabled) {
        inside = false
        moved = false
        pointerDirty = false
        pressed = false
        hover = false
        pill = false
        textMode = false
        nativeMode = false
        labelTarget = null
        cancelAnimationFrame(rafLabel)
        cancelAnimationFrame(rafMove)
        rafMove = 0
        targetText = ''
        label.textContent = ''
      } else if (reducedMotion.matches && moved) {
        currentX = lastX
        currentY = lastY
        wrapper.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
        cancelAnimationFrame(rafLabel)
        rafLabel = 0
        label.textContent = targetText
        measuredLabelWidth = 0
        measuredLabelHeight = 0
        if (targetText) positionLabel()
      }

      apply()
    }

    syncEnabled()
    finePointer.addEventListener('change', syncEnabled)
    reducedMotion.addEventListener('change', syncEnabled)
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('click', onClick, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    window.addEventListener('blur', onPointerUp)

    return () => {
      cancelAnimationFrame(rafMove)
      cancelAnimationFrame(rafLabel)
      finePointer.removeEventListener('change', syncEnabled)
      reducedMotion.removeEventListener('change', syncEnabled)
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('click', onClick)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      window.removeEventListener('blur', onPointerUp)
      root.classList.remove('has-custom-cursor')
    }
  }, [])

  return { wrapperRef, labelRef }
}
