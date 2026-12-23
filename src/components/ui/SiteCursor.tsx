import { useSiteCursor } from '../../hooks/useSiteCursor'

/** Rendered once in App. Pointer-only decoration — see useSiteCursor for behaviour. */
export function SiteCursor() {
  const { wrapperRef, labelRef } = useSiteCursor()

  return (
    <div
      ref={wrapperRef}
      className="site-cursor"
      aria-hidden="true"
      data-visible="false"
      data-pressed="false"
      data-pill="false"
      data-invert="false"
      data-text="false"
      data-native="false"
    >
      <span className="site-cursor__square" />
      <span className="site-cursor__caret" />
      <span ref={labelRef} className="site-cursor__label" />
    </div>
  )
}
