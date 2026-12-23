import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { createPortal } from 'react-dom'
import type { Certification, CertificationGroup } from '../../content/types'
import { cn } from '../../lib/cn'

type FlatCertificate = {
  source: string
  cert: Certification
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
  returnFocusTo,
}: {
  items: FlatCertificate[]
  index: number
  onIndexChange: (next: number) => void
  onClose: () => void
  returnFocusTo: React.RefObject<HTMLButtonElement | null>
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]
  const total = items.length
  const titleId = `certificate-lightbox-title-${index}`

  // Lock scroll, focus the dialog, and restore focus when the lightbox closes.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const trigger = returnFocusTo.current
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      trigger?.focus()
    }
  }, [returnFocusTo])

  // Keyboard controls: Esc closes, arrows navigate, Tab stays inside the dialog.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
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
      data-cursor-invert
      onMouseDown={onBackdropMouseDown}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/95 p-4 md:p-8"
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
            <span className="hidden sm:inline">{item.source} — </span>
            Certificate {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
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

        <div className="mt-5 flex min-h-0 flex-1 items-center justify-center overflow-hidden border border-cream/20 bg-cream/5 p-2 md:p-4">
          <img
            key={item.cert.image.src}
            src={item.cert.image.src}
            alt={item.cert.image.alt}
            className="depth-card max-h-[58svh] w-auto max-w-full object-contain md:max-h-[64svh]"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div className="min-w-0 flex-1 basis-60">
            <p className="font-mono text-[10px] leading-none tracking-[0.14em] text-sand uppercase">
              {item.source}
            </p>
            <h3
              id={titleId}
              className="mt-2 font-display text-xl leading-tight font-semibold tracking-[-0.015em] text-cream md:text-2xl"
            >
              {item.cert.title}
            </h3>
            {item.cert.date ? (
              <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.14em] text-sand uppercase">
                {item.cert.date}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onIndexChange((index - 1 + total) % total)}
              aria-label="Previous certificate"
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
              aria-label="Next certificate"
              data-cursor-label="Next"
              data-cursor="pill"
              className={navButtonClass}
            >
              <span className="hidden sm:inline">Next</span>
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export function CertificateGallery({ groups }: { groups: CertificationGroup[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const closeLightbox = useCallback(() => setOpenIndex(null), [])
  const changeIndex = useCallback((next: number) => setOpenIndex(next), [])

  const flat: FlatCertificate[] = groups.flatMap((group) =>
    group.items.map((cert) => ({ source: group.source, cert })),
  )

  const offsets = groups.map((_, groupIndex) =>
    groups.slice(0, groupIndex).reduce((sum, group) => sum + group.items.length, 0),
  )

  return (
    <>
      <div className="border-b border-espresso/20">
        {groups.map((group, groupIndex) => {
          const largeGroup = group.items.length > 6
          return (
            <div
              key={group.source}
              className="grid grid-cols-12 gap-x-gutter gap-y-4 border-t border-espresso/20 py-6 first:border-t-0 md:py-8"
            >
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10.5px] leading-[1.6] font-medium tracking-[0.14em] text-espresso uppercase">
                  {group.source}
                </p>
                <p className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  {String(group.items.length).padStart(2, '0')}{' '}
                  {group.items.length === 1 ? 'certificate' : 'certificates'}
                </p>
              </div>

              <ul
                className={cn(
                  'col-span-12 grid gap-4 sm:grid-cols-2 md:col-span-9',
                  largeGroup ? 'xl:grid-cols-4' : 'lg:grid-cols-3',
                )}
              >
                {group.items.map((cert, i) => {
                  const flatIndex = offsets[groupIndex] + i
                  return (
                    <li key={cert.title}>
                      <button
                        type="button"
                        onClick={(event) => {
                          triggerRef.current = event.currentTarget
                          setOpenIndex(flatIndex)
                        }}
                        aria-label={`View certificate: ${cert.title} — ${group.source}`}
                        data-cursor-label="View certificate"
                        data-cursor="pill"
                        className="group block w-full text-left"
                      >
                        <span className="block overflow-hidden border border-espresso/15 bg-sand">
                          <img
                            src={cert.image.src}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="depth-card aspect-[16/10] w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                          />
                        </span>
                        <span className="mt-2.5 block text-[0.92rem] leading-snug text-charcoal underline-offset-4 group-hover:underline">
                          {cert.title}
                        </span>
                        {cert.date ? (
                          <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                            {cert.date}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>

      {openIndex !== null ? (
        <Lightbox
          items={flat}
          index={openIndex}
          onIndexChange={changeIndex}
          onClose={closeLightbox}
          returnFocusTo={triggerRef}
        />
      ) : null}
    </>
  )
}
