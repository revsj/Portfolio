import { useEffect } from 'react'

const DEPTH_SELECTOR = '.depth-card'

function depthTarget(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null
  return target.closest<HTMLElement>(DEPTH_SELECTOR)
}

function setDepth(element: HTMLElement, x: number, y: number, tracking: boolean) {
  const rect = element.getBoundingClientRect()
  if (!rect.width || !rect.height) return

  const horizontal = Math.max(-0.5, Math.min(0.5, (x - rect.left) / rect.width - 0.5))
  const vertical = Math.max(-0.5, Math.min(0.5, (y - rect.top) / rect.height - 0.5))

  element.style.setProperty('--depth-rx', `${(-vertical * 24).toFixed(2)}deg`)
  element.style.setProperty('--depth-ry', `${(horizontal * 28).toFixed(2)}deg`)
  element.style.setProperty('--depth-z', '16px')
  element.dataset.depthTracking = String(tracking)
  element.dataset.depthActive = 'true'
}

function resetDepth(element: HTMLElement) {
  element.style.setProperty('--depth-rx', '0deg')
  element.style.setProperty('--depth-ry', '0deg')
  element.style.setProperty('--depth-z', '0px')
  element.dataset.depthTracking = 'false'
  element.dataset.depthActive = 'false'
}

export function useImageDepth() {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    let hoverTarget: HTMLElement | null = null
    let dragTarget: HTMLElement | null = null
    let dragPointerId: number | null = null
    let pendingMove: PointerEvent | null = null
    let moveRaf = 0

    const resetHover = () => {
      if (hoverTarget && hoverTarget !== dragTarget) resetDepth(hoverTarget)
      hoverTarget = null
    }

    const onPointerMove = (event: PointerEvent) => {
      pendingMove = event
      if (moveRaf) return
      moveRaf = requestAnimationFrame(() => {
        moveRaf = 0
        const next = pendingMove
        pendingMove = null
        if (!next) return

        if (dragTarget && next.pointerId === dragPointerId) {
          setDepth(dragTarget, next.clientX, next.clientY, true)
          return
        }

        if (!finePointer.matches || next.pointerType !== 'mouse') return
        const target = depthTarget(next.target)
        if (target !== hoverTarget) {
          resetHover()
          hoverTarget = target
        }
        if (hoverTarget) setDepth(hoverTarget, next.clientX, next.clientY, true)
      })
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return
      const target = depthTarget(event.target)
      if (!target) return
      resetHover()
      dragTarget = target
      dragPointerId = event.pointerId
      setDepth(target, event.clientX, event.clientY, true)
    }

    const endDrag = (event: PointerEvent) => {
      if (!dragTarget || event.pointerId !== dragPointerId) return
      resetDepth(dragTarget)
      dragTarget = null
      dragPointerId = null
    }

    const onPointerOut = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !hoverTarget) return
      const nextTarget = depthTarget(event.relatedTarget)
      if (nextTarget !== hoverTarget) resetHover()
    }

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      resetHover()
      if (dragTarget) resetDepth(dragTarget)
      dragTarget = null
      dragPointerId = null
    }

    document.addEventListener('pointermove', onPointerMove)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('pointerup', endDrag)
    document.addEventListener('pointercancel', endDrag)
    document.addEventListener('pointerout', onPointerOut)
    reducedMotion.addEventListener('change', onMotionPreferenceChange)

    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerup', endDrag)
      document.removeEventListener('pointercancel', endDrag)
      document.removeEventListener('pointerout', onPointerOut)
      reducedMotion.removeEventListener('change', onMotionPreferenceChange)
      if (moveRaf) cancelAnimationFrame(moveRaf)
      moveRaf = 0
      pendingMove = null
      resetHover()
      if (dragTarget) resetDepth(dragTarget)
    }
  }, [])
}
