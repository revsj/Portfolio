import { useEffect, useLayoutEffect, useRef } from 'react'

const ROLES = ['Developer', 'Community Builder', 'Content Creator'] as const

/**
 * One-time opening overlay: dots fade in, the vermilion square reveals the
 * name, roles cycle, then a dashed scissor cut splits the screen into halves.
 * Decorative layers are aria-hidden; the only control is Skip.
 */
export function OpeningIntro({ onFinish }: { onFinish: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLSpanElement>(null)

  // Move keyboard focus into the dialog without pulling the scroll position.
  useEffect(() => {
    rootRef.current?.focus({ preventScroll: true })
  }, [])

  // Start the square at the horizontal viewport center, then let CSS animate it
  // left to dock beside the name. Both clipped copies inherit the same offset.
  useLayoutEffect(() => {
    const root = rootRef.current
    const title = titleRef.current
    const mark = markRef.current
    if (!root || !title || !mark) return

    const measure = () => {
      const titleRect = title.getBoundingClientRect()
      const markCenterX = titleRect.left + mark.offsetLeft + mark.offsetWidth / 2
      const markCenterY = titleRect.top + mark.offsetTop + mark.offsetHeight / 2
      root.style.setProperty('--intro-mark-from-x', `${window.innerWidth / 2 - markCenterX}px`)
      root.style.setProperty('--intro-mark-from-y', `${window.innerHeight / 2 - markCenterY}px`)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(title)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure).catch(() => {})

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const renderStage = (half: 'top' | 'bottom') => (
    <div className="intro__stage" aria-hidden="true">
      <div className="intro__dots" />

      <div className="intro__title" ref={half === 'top' ? titleRef : undefined}>
        <span className="intro__mark" ref={half === 'top' ? markRef : undefined} />
        <span className="intro__name">
          <span className="intro__name-text">Revo Jalandoni</span>
        </span>
      </div>

      <div className="intro__roles">
        {ROLES.map((role, index) => (
          <span key={role} className={`intro__role intro__role--${index + 1}`}>
            {role}
          </span>
        ))}
      </div>
    </div>
  )

  return (
    <div
      ref={rootRef}
      className="intro"
      role="dialog"
      aria-modal="true"
      aria-label="Opening animation"
      tabIndex={-1}
    >
      <div className="intro__half intro__half--top">
        {renderStage('top')}
        <button type="button" className="intro__skip" onClick={onFinish}>
          Skip
        </button>
      </div>
      <div className="intro__half intro__half--bottom">{renderStage('bottom')}</div>

      <div className="intro__cut" aria-hidden="true">
        <span className="intro__cut-line" />
        <span className="intro__scissor">✂</span>
      </div>
    </div>
  )
}
