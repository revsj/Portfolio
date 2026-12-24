import { useDotField } from '../../hooks/useDotField'

/** Single fixed canvas behind the page. Decorative, pointer-transparent. */
export function DotField() {
  const canvasRef = useDotField()

  return <canvas ref={canvasRef} className="site-dots" aria-hidden="true" />
}
