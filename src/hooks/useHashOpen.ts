import { useCallback, useEffect, useState } from 'react'

/**
 * One-open-at-a-time project sheets, deep-linkable via `#work/<slug>`.
 * Opening/closing updates the hash with replaceState so the page never jumps;
 * loading a URL that already has `#work/<slug>` opens and scrolls to that project.
 */
export function useHashOpen(slugs: readonly string[]) {
  const slugFromHash = useCallback(() => {
    if (typeof window === 'undefined') return null
    const match = window.location.hash.match(/^#work\/([a-z0-9-]+)$/i)
    const slug = match?.[1] ?? null
    return slug && slugs.includes(slug) ? slug : null
  }, [slugs])

  const [openSlug, setOpenSlug] = useState<string | null>(slugFromHash)

  useEffect(() => {
    const scrollTo = (slug: string) => {
      requestAnimationFrame(() => {
        document.getElementById(`work-${slug}`)?.scrollIntoView({ block: 'start' })
      })
    }

    const initial = slugFromHash()
    if (initial) scrollTo(initial)

    const onHashChange = () => {
      const slug = slugFromHash()
      setOpenSlug(slug)
      if (slug) scrollTo(slug)
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [slugFromHash])

  const setHash = (slug: string | null) => {
    const base = window.location.pathname + window.location.search
    window.history.replaceState(null, '', slug ? `${base}#work/${slug}` : `${base}#work`)
  }

  const toggle = useCallback(
    (slug: string) => {
      const next = openSlug === slug ? null : slug
      setOpenSlug(next)
      setHash(next)
    },
    [openSlug],
  )

  const close = useCallback(() => {
    setOpenSlug(null)
    setHash(null)
  }, [])

  return { openSlug, toggle, close }
}
