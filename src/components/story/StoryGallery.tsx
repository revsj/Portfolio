import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent, RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { ImageAsset } from '../../content/types'
import { cn } from '../../lib/cn'

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function StoryLightbox({
  images,
  index,
  storyTitle,
  onIndexChange,
  onClose,
  returnFocusTo,
}: {
  images: ImageAsset[]
  index: number
  storyTitle: string
  onIndexChange: (next: number) => void
  onClose: () => void
  returnFocusTo: RefObject<HTMLButtonElement | null>
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const image = images[index]
  const total = images.length
  const titleId = `story-photo-title-${index}`

  useEffect(() => {
    const trigger = returnFocusTo.current
    closeRef.current?.focus()
    return () => trigger?.focus()
  }, [returnFocusTo])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onIndexChange((index + 1) % total)
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onIndexChange((index - 1 + total) % total)
        return
      }
      if (event.key === 'Tab') {
        const dialog = dialogRef.current
        if (!dialog) return
        const focusables = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [index, total, onClose, onIndexChange])

  const onBackdropMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  const navButtonClass =
    'inline-flex h-10 items-center gap-2 border border-cream/30 px-3.5 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-cream uppercase transition-colors hover:border-cream hover:bg-cream hover:text-espresso'

  return createPortal(
    <div
      data-story-lightbox
      data-cursor-invert
      onMouseDown={onBackdropMouseDown}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-espresso/97 p-4 backdrop-blur-sm md:p-8"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-full w-full max-w-5xl flex-col"
      >
        <div className="flex items-center justify-between gap-4 border-b border-cream/25 pb-3">
          <p className="min-w-0 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-sand uppercase">
            <span className="hidden sm:inline">{storyTitle} — </span>
            Photo {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            data-cursor-label="Close"
            className="inline-flex shrink-0 items-center gap-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-cream uppercase underline-offset-4 hover:underline"
          >
            Close
            <span aria-hidden className="text-[13px] leading-none">
              ✕
            </span>
          </button>
        </div>

        <div className="mt-5 flex min-h-0 flex-1 items-center justify-center border border-cream/20 bg-cream/5 p-2 md:p-4">
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className="max-h-[58svh] w-auto max-w-full object-contain md:max-h-[64svh]"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div className="min-w-0 flex-1 basis-60">
            <p className="font-mono text-[10px] leading-none tracking-[0.14em] text-sand uppercase">
              {storyTitle}
            </p>
            <h3
              id={titleId}
              className="mt-2 font-display text-xl leading-tight font-semibold tracking-[-0.015em] text-cream md:text-2xl"
            >
              {image.caption ?? `Photo ${String(index + 1).padStart(2, '0')}`}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-sand">{image.alt}</p>
          </div>

          {total > 1 ? (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onIndexChange((index - 1 + total) % total)}
                aria-label="Previous photo"
                data-cursor-label="Prev"
                data-cursor="pill"
                className={navButtonClass}
              >
                <span aria-hidden>←</span>
                <span className="hidden sm:inline">Prev</span>
              </button>
              <button
                type="button"
                onClick={() => onIndexChange((index + 1) % total)}
                aria-label="Next photo"
                data-cursor-label="Next"
                data-cursor="pill"
                className={navButtonClass}
              >
                <span className="hidden sm:inline">Next</span>
                <span aria-hidden>→</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  )
}

/**
 * Centered editorial photo grid: 2 columns on ≥sm, 1 column on mobile,
 * uniform 16:10 frames, centered captions, and an odd last photo centered
 * at the same column width. Clicking any photo opens the full-size viewer.
 */
export function StoryGallery({ images, storyTitle }: { images: ImageAsset[]; storyTitle: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const closeLightbox = useCallback(() => setOpenIndex(null), [])
  const changeIndex = useCallback((next: number) => setOpenIndex(next), [])
  const total = images.length
  const oddLast = total % 2 === 1

  if (total === 0) return null

  return (
    <>
      <ul className="mx-auto grid w-full gap-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7" aria-label={`${storyTitle} photos`}>
        {images.map((image, i) => {
          const centeredOdd = oddLast && i === total - 1
          return (
            <li
              key={`${image.src}-${i}`}
              className={cn(
                'min-w-0',
                centeredOdd && 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.625rem)]',
              )}
            >
              <figure className="flex h-full flex-col">
                <button
                  type="button"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget
                    setOpenIndex(i)
                  }}
                  aria-label={`Enlarge photo ${i + 1} of ${total}: ${image.caption ?? image.alt}`}
                  data-cursor-label="Enlarge"
                  data-cursor="pill"
                  className="group relative block w-full overflow-hidden border border-espresso/15 bg-sand"
                >
                  <span className="block aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        'size-full transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none',
                        image.fit === 'contain' ? 'object-contain' : 'object-cover',
                      )}
                      style={image.position ? { objectPosition: image.position } : undefined}
                    />
                  </span>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-2.5 bottom-2.5 border border-espresso/15 bg-cream/92 px-2 py-1 font-mono text-[9.5px] leading-none tracking-[0.12em] text-espresso uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                  >
                    Enlarge ↗
                  </span>
                </button>
                {image.caption ? (
                  <figcaption className="mt-2.5 px-2 text-center font-mono text-[10.5px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                    {image.caption}
                  </figcaption>
                ) : null}
              </figure>
            </li>
          )
        })}
      </ul>

      {openIndex !== null ? (
        <StoryLightbox
          images={images}
          index={openIndex}
          storyTitle={storyTitle}
          onIndexChange={changeIndex}
          onClose={closeLightbox}
          returnFocusTo={triggerRef}
        />
      ) : null}
    </>
  )
}
