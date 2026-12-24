import { useCallback, useEffect, useState } from 'react'
import { INTRO_DURATION_MS, markIntroSeen, shouldPlayIntro } from '../lib/intro'

/**
 * Decides whether the opening sequence should play, locks scrolling while it
 * is active, and ends it on timeout, Escape, Skip, or reduced motion.
 */
export function useOpeningIntro() {
  const [playing, setPlaying] = useState(() => shouldPlayIntro())
  const finish = useCallback(() => setPlaying(false), [])

  useEffect(() => {
    if (!playing) return

    markIntroSeen()
    const root = document.documentElement
    root.classList.add('intro-playing')

    const timer = window.setTimeout(finish, INTRO_DURATION_MS)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const onMotionChange = () => {
      if (reducedMotion.matches) finish()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish()
    }

    reducedMotion.addEventListener('change', onMotionChange)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(timer)
      reducedMotion.removeEventListener('change', onMotionChange)
      window.removeEventListener('keydown', onKeyDown)
      root.classList.remove('intro-playing')
    }
  }, [playing, finish])

  return { playing, finish }
}
