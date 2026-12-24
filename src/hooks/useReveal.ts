import { useEffect } from 'react'

/** Adds `.is-in` to every `[data-reveal]` element the first time it enters the viewport. */
export function useReveal() {
  useEffect(() => {
    let intersectionObserver: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add('is-in')
            intersectionObserver?.unobserve(entry.target)
          }
        },
        { rootMargin: '0px', threshold: 0 },
      )
    }

    const observe = (root: ParentNode) => {
      const elements = Array.from(
        root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'),
      )
      if (root instanceof HTMLElement && root.matches('[data-reveal]:not(.is-in)')) {
        elements.unshift(root)
      }
      elements.forEach((element) => {
        if (intersectionObserver) intersectionObserver.observe(element)
        else element.classList.add('is-in')
      })
    }

    observe(document)
    const mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observe(node)
        })
      }
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutationObserver.disconnect()
      intersectionObserver?.disconnect()
    }
  }, [])
}
