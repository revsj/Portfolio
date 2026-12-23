import { site } from '../../content/site'
import { cn } from '../../lib/cn'

export type PortraitImage = {
  src: string
  alt: string
  width: number
  height: number
  /** CSS object-position for the cover crop */
  position: string
}

/**
 * Portrait frame used in the hero and About section.
 * Renders the real photo once the portrait has a `src`; until then it shows a
 * clearly labelled, deliberately typographic placeholder (never a stock face).
 */
export function Portrait({
  image = site.portrait,
  className,
}: {
  image?: PortraitImage
  className?: string
}) {
  if (image.src) {
    return (
      <div className={cn('aspect-[4/5] w-full overflow-hidden border border-espresso', className)}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="depth-card size-full object-cover"
          style={{ objectPosition: image.position }}
        />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label="Portrait of Revo Jalandoni — photo to be added"
      className={cn(
        'relative aspect-[4/5] w-full overflow-hidden border border-espresso bg-sand select-none',
        className,
      )}
    >
      <span aria-hidden className="absolute inset-y-0 left-[22%] w-px bg-espresso/15" />
      <span aria-hidden className="absolute inset-y-0 left-[64%] w-px bg-espresso/15" />
      <span aria-hidden className="absolute inset-x-0 top-[38%] h-px bg-espresso/15" />

      <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-6">
        <div className="flex items-start justify-between gap-4 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-espresso uppercase">
          <span>Portrait</span>
          <span>04 : 05</span>
        </div>

        <span
          aria-hidden
          className="block text-center font-display text-[clamp(6.5rem,19vw,11rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-espresso"
        >
          RJ
        </span>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] uppercase">
          <span className="bg-espresso px-2.5 py-1.5 text-cream">Revo Jalandoni</span>
          <span className="bg-cream px-2.5 py-1.5 text-espresso">Photo to be added</span>
        </div>
      </div>
    </div>
  )
}
