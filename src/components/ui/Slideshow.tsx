import { useId, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, TouchEvent as ReactTouchEvent } from 'react'
import type { ImageAsset } from '../../content/types'
import { cn } from '../../lib/cn'

type SlideshowProps = {
  images: ImageAsset[]
  /** Accessible name for the carousel region */
  label: string
  /** Frame ratio: 16:10 landscape (default) or 4:5 portrait */
  aspect?: 'landscape' | 'portrait'
  className?: string
  /** Hide captions and counter text (e.g. portrait gallery) */
  minimal?: boolean
}

/**
 * Manual-only image slideshow — no autoplay.
 * Controls: Prev / Next buttons, counter, ← / → keys, and touch swipe.
 * Falls back to a single static figure when there is only one image.
 */
export function Slideshow({
  images,
  label,
  aspect = 'landscape',
  className,
  minimal = false,
}: SlideshowProps) {
  const [index, setIndex] = useState(0)
  const touchX = useRef<number | null>(null)
  const carouselId = useId()
  const count = images.length

  if (count === 0) return null

  const safeIndex = Math.min(index, count - 1)
  const current = images[safeIndex]
  const frameClass = aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[16/10]'

  if (count === 1) {
    return (
      <figure className={cn('min-w-0', className)}>
        <div
          className={cn(
            'overflow-hidden border border-espresso/15 bg-sand',
            frameClass,
            current.fit === 'contain' && 'bg-sand',
          )}
        >
          <img
            src={current.src}
            alt={current.alt}
            loading="lazy"
            decoding="async"
            className={cn(
              'depth-card size-full',
              current.fit === 'contain' ? 'object-contain' : 'object-cover',
            )}
            style={current.position ? { objectPosition: current.position } : undefined}
          />
        </div>
        {!minimal && current.caption ? (
          <figcaption className="mt-2.5 font-mono text-[10.5px] leading-relaxed tracking-[0.12em] text-muted uppercase">
            {current.caption}
          </figcaption>
        ) : null}
      </figure>
    )
  }

  const go = (step: number) => setIndex((value) => (value + step + count) % count)

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
  }

  const onTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    touchX.current = event.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (touchX.current === null) return
    const delta = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
    touchX.current = null
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1)
  }

  const buttonClass =
    'inline-flex h-9 items-center gap-1.5 border border-espresso/30 bg-cream px-3 font-mono text-[10px] leading-none font-medium tracking-[0.14em] text-espresso uppercase transition-colors hover:border-espresso hover:bg-espresso hover:text-cream'

  return (
    <figure className={cn('min-w-0', className)}>
      <div
        id={carouselId}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative touch-pan-y select-none"
      >
        <div className={cn('overflow-hidden border border-espresso/15 bg-sand', frameClass)}>
          <div
            className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
          >
            {images.map((image, i) => (
              <div
                key={`${image.src}-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={i !== safeIndex}
                className={cn('size-full shrink-0', image.fit === 'contain' && 'bg-sand')}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className={cn(
                    'depth-card size-full',
                    image.fit === 'contain' ? 'object-contain' : 'object-cover',
                  )}
                  style={image.position ? { objectPosition: image.position } : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
        <figcaption className="min-w-0 flex-1 basis-40 font-mono text-[10.5px] leading-relaxed tracking-[0.12em] text-muted uppercase">
          {!minimal ? (
            <>
              <span className="text-espresso">{current.caption ?? label}</span>
              <span className="sr-only">{` — photo ${safeIndex + 1} of ${count}`}</span>
            </>
          ) : null}
        </figcaption>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-controls={carouselId}
            aria-label={`Previous photo — ${label}`}
            data-cursor-label="Prev"
            data-cursor="pill"
            className={buttonClass}
          >
            <span aria-hidden>←</span>
            <span className={minimal ? 'sr-only' : undefined}>Prev</span>
          </button>
          <span
            aria-live="polite"
            aria-atomic="true"
            className="min-w-13 text-center font-mono text-[10.5px] leading-none tracking-[0.14em] text-espresso tabular-nums"
          >
            {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            aria-controls={carouselId}
            aria-label={`Next photo — ${label}`}
            data-cursor-label="Next"
            data-cursor="pill"
            className={buttonClass}
          >
            <span className={minimal ? 'sr-only' : undefined}>Next</span>
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </figure>
  )
}
