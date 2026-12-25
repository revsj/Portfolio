import { useCallback, useEffect, useState } from 'react'

type IntroWindow = Window & {
  __introActive?: boolean
  __skipIntro?: () => void
}

function isIntroActive() {
  return typeof window !== 'undefined' && Boolean((window as IntroWindow).__introActive)
}

/**
 * Mirrors the inline boot intro's state into React so the page stays inert and
 * scroll-locked until the opening sequence completes or is skipped.
 */
export function useOpeningIntro() {
  const [playing, setPlaying] = useState(isIntroActive)
  const finish = useCallback(() => {
    const introWindow = window as IntroWindow
    if (typeof introWindow.__skipIntro === 'function') introWindow.__skipIntro()
    else setPlaying(false)
  }, [])

  useEffect(() => {
    if (!playing) return

    const root = document.documentElement
    const introWindow = window as IntroWindow
    const onFinished = () => setPlaying(false)

    window.addEventListener('portfolio-intro-finished', onFinished)
    root.classList.add('intro-playing')

    // Catch the narrow window where the boot intro finishes before this effect subscribes.
    queueMicrotask(() => {
      if (!introWindow.__introActive) setPlaying(false)
    })

    return () => {
      window.removeEventListener('portfolio-intro-finished', onFinished)
      if (!introWindow.__introActive) root.classList.remove('intro-playing')
    }
  }, [playing])

  return { playing, finish }
}
