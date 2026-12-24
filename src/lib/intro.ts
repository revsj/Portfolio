/** Session flag so the opening sequence plays at most once per browser session. */
export const INTRO_SEEN_KEY = 'portfolio-intro-seen'

/** Keep in sync with the final split animation in index.css (ends at 2900ms). */
export const INTRO_DURATION_MS = 2950

function isDirectLinkHash(hash: string) {
  const target = hash.replace(/^#/, '').trim().toLowerCase()
  return target.length > 0 && target !== 'top'
}

/**
 * The opening only plays on a normal home visit with motion allowed, no direct
 * section/story hash, and no session flag yet.
 */
export function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (isDirectLinkHash(window.location.hash)) return false

  try {
    if (window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1') return false
  } catch {
    // Without session storage, skip rather than replaying on every reload.
    return false
  }

  return true
}

export function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, '1')
  } catch {
    // Playback still works when storage is blocked.
  }
}
