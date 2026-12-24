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
 * Renders a portrait only when a real image source is available.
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

  return null
}
