import { useEffect, useRef } from 'react'

const INTERACTIVE_SELECTOR =
  'a[href], button, summary, label[for], select, input, textarea, [role="button"], [data-cursor], [data-cursor-label]'

const TEXT_INPUT_SELECTOR = 'textarea, select, [contenteditable="true"], input'

type CaretDocument = Document & {
  caretRangeFromPoint?: (x: number, y: number) => Range | null
  caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node } | null
}

/** True when (x, y) sits on a selectable text node. */
function isOverText(x: number, y: number, el: Element): boolean {
  if (getComputedStyle(el).userSelect === 'none') return false

  const doc = document as CaretDocument
  let node: Node | null = null

  if (typeof doc.caretRangeFromPoint === 'function') {
    node = doc.caretRangeFromPoint(x, y)?.startContainer ?? null
  } else if (typeof doc.caretPositionFromPoint === 'function') {
    node = doc.caretPositionFromPoint(x, y)?.offsetNode ?? null
  }

  if (!node || node.nodeType !== Node.TEXT_NODE) return false
  const text = node.textContent
  if (!text || !text.trim()) return false

  const range = document.createRange()
  range.selectNodeContents(node)
  const rects = Array.from(range.getClientRects()).filter((rect) => rect.width > 0)
  return rects.some(
    (rect) =>
      x >= rect.left - 6 && x <= rect.right + 6 && y >= rect.top - 6 && y <= rect.bottom + 6,
  )
}

/**
 * shahimim-style custom cursor:
 * a 14px square that follows the pointer, grows on interactive elements,
 * types a label beside it, flips colour over `[data-cursor-invert]` areas,
 * and becomes an orange caret over selectable text.
 *
 * Disabled on touch / coarse pointers and under `prefers-reduced-motion: reduce`.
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
    let lastX = 0
    let lastY = 0
    let rafMove = 0
    let rafLabel = 0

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
      const start = performance.now()

      if (!next) {
        const duration = Math.min(40 + 10 * previous.length, 160)
        const erase = (now: number) => {
          const progress = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - progress, 3)
          label.textContent = previous.slice(0, Math.round((1 - eased) * previous.length))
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
      wrapper.style.transform = `translate3d(${px}px, ${py}px, 0)`

      const el = document.elementFromPoint(px, py)
      if (!el) {
        nativeMode = false
        setTextMode(false)
        return
      }

      invert = Boolean(el.closest('[data-cursor-invert]'))
      nativeMode = Boolean(el.closest(TEXT_INPUT_SELECTOR))
      const interactive = el.closest(INTERACTIVE_SELECTOR)

      if (nativeMode) {
        hover = false
        pill = false
        animateLabel('')
        setTextMode(false)
      } else if (interactive) {
        hover = true
        const resolved = resolveLabel(interactive)
        pill = resolved.pill
        animateLabel(resolved.text)
        setTextMode(false)
      } else {
        hover = false
        pill = false
        setTextMode(isOverText(px, py, el))
        animateLabel('')
      }

      apply()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!enabled || event.pointerType === 'touch') return
      lastX = event.clientX
      lastY = event.clientY
      cancelAnimationFrame(rafMove)
      rafMove = requestAnimationFrame(() => refreshAt(lastX, lastY))
    }

    // Overlays and dialogs can open under a stationary pointer after a click;
    // refresh so a stale "Read story" / "Enlarge" label doesn't float above them.
    const onClick = () => {
      if (!enabled || !moved) return
      cancelAnimationFrame(rafMove)
      rafMove = requestAnimationFrame(() => refreshAt(lastX, lastY))
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!enabled || event.pointerType === 'touch') return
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
      enabled = finePointer.matches && !reducedMotion.matches
      root.classList.toggle('has-custom-cursor', enabled)

      if (!enabled) {
        inside = false
        moved = false
        pressed = false
        hover = false
        pill = false
        textMode = false
        nativeMode = false
        cancelAnimationFrame(rafLabel)
        targetText = ''
        label.textContent = ''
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
