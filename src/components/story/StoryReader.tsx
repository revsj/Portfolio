import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { createPortal } from 'react-dom'
import { getStory, isStorySlug, resolveStorySlug, stories } from '../../content/stories'
import type { Story } from '../../content/types'
import { StoryGallery } from './StoryGallery'
import { STORY_OPEN_EVENT } from './storyEvents'
import type { StoryOpenDetail } from './storyEvents'

const STORY_HASH = /^#story\/([a-z0-9-]+)$/i

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function slugFromHash(): string | null {
  if (typeof window === 'undefined') return null
  const match = window.location.hash.match(STORY_HASH)
  const slug = match?.[1] ?? null
  return slug ? (resolveStorySlug(slug) ?? null) : null
}

function MetaItem({ children }: { children: string }) {
  return (
    <span className="inline-block max-w-full text-espresso">
      <span aria-hidden className="mr-2 inline-block size-1.5 -translate-y-px bg-caramel" />
      {children}
    </span>
  )
}

function StoryOverlay({
  story,
  index,
  prev,
  next,
  onNavigate,
  onClose,
  triggerRef,
}: {
  story: Story
  index: number
  prev: Story
  next: Story
  onNavigate: (slug: string) => void
  onClose: () => void
  triggerRef: RefObject<HTMLElement | null>
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = `story-title-${story.slug}`
  const galleryId = `story-gallery-${story.slug}`
  const creditsId = `story-credits-${story.slug}`
  const meta = [story.dateLabel, story.role, story.venue].filter(Boolean) as string[]
  const hasCredits =
    (story.partnerGroups?.length ?? 0) > 0 || (story.people?.length ?? 0) > 0
  const total = stories.length

  // Lock page scroll while reading; restore focus to the trigger on close.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const trigger = triggerRef.current
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      if (trigger && document.contains(trigger)) trigger.focus()
    }
  }, [triggerRef])

  // New story: start at the top of the overlay and put focus on Close.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
    closeRef.current?.focus({ preventScroll: true })
  }, [story.slug])

  // Esc closes the story, Tab cycles inside the dialog. While the photo
  // lightbox is open it owns keyboard handling.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector('[data-story-lightbox]')) return
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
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
  }, [onClose])

  const navButtonClass =
    'inline-flex h-10 items-center gap-2 border border-espresso bg-cream px-3.5 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-cream'

  return createPortal(
    <div
      ref={scrollRef}
      data-story-overlay
      className="fixed inset-0 z-[75] overflow-y-auto overscroll-contain bg-cream"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative min-h-full"
      >
        <header className="sticky top-0 z-20 border-b border-espresso/15 bg-cream/95 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8 md:h-16">
            <p className="min-w-0 truncate font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-espresso uppercase">
              Story{' '}
              <span className="tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="hidden text-muted sm:inline">
                {' '}
                — {story.kind === 'experience' ? 'Leadership & community' : 'Event'}
              </span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              data-cursor-label="Close"
              className="inline-flex shrink-0 items-center gap-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-espresso uppercase underline-offset-4 hover:underline"
            >
              Close
              <span aria-hidden className="text-[13px] leading-none">
                ✕
              </span>
            </button>
          </div>
        </header>

        <article className="sheet-in mx-auto w-full max-w-4xl px-5 pt-10 pb-16 sm:px-8 md:pt-14 md:pb-24">
          <header className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-[10.5px] leading-relaxed font-medium tracking-[0.16em] text-caramel uppercase">
              {story.kicker}
            </p>
            <h2
              id={titleId}
              className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-espresso"
            >
              {story.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl font-serif text-[1.25rem] leading-snug text-charcoal italic md:text-[1.4rem]">
              {story.summary}
            </p>

            {meta.length > 0 ? (
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 font-mono text-[10.5px] leading-relaxed tracking-[0.14em] uppercase">
                {meta.map((item) => (
                  <MetaItem key={item}>{item}</MetaItem>
                ))}
              </div>
            ) : null}
          </header>

          <div className="mx-auto mt-10 max-w-[66ch] space-y-5 text-[1.02rem] leading-[1.78] text-charcoal md:mt-12">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {story.quote ? (
            <blockquote className="mx-auto mt-9 max-w-2xl border-y border-espresso/15 py-6 text-center">
              <p className="font-serif text-2xl leading-snug text-espresso italic md:text-[1.75rem]">
                “{story.quote.text}”
              </p>
              {story.quote.attribution ? (
                <footer className="mt-3 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  — {story.quote.attribution}
                </footer>
              ) : null}
            </blockquote>
          ) : null}

          {story.takeaways && story.takeaways.length > 0 ? (
            <section
              className="mx-auto mt-9 max-w-[66ch] border border-espresso/20 bg-sand/60 p-5 md:p-6"
              aria-label="Takeaways"
            >
              <h3 className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
                Takeaways
              </h3>
              <ol className="mt-4 grid gap-3">
                {story.takeaways.map((takeaway, i) => (
                  <li
                    key={takeaway}
                    className="flex items-baseline gap-3 text-[0.97rem] leading-relaxed text-charcoal"
                  >
                    <span className="shrink-0 font-mono text-[10.5px] tracking-[0.12em] text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {takeaway}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {story.featuredStartups && story.featuredStartups.length > 0 ? (
            <section
              className="mx-auto mt-9 max-w-[66ch] border border-espresso/25 bg-sand p-5 text-center md:p-6"
              aria-label="Featured startups"
            >
              <h3 className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
                Featured startups
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal">
                These startups belong to their founders — my role was judging and testing only.
              </p>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {story.featuredStartups.map((startup) => (
                  <li
                    key={startup}
                    className="border border-espresso/20 bg-cream px-3 py-1.5 text-[0.86rem] leading-snug text-charcoal"
                  >
                    {startup}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {story.tags && story.tags.length > 0 ? (
            <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-2" aria-label="Focus areas">
              {story.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center border border-espresso/25 bg-cream px-2.5 py-1.5 font-mono text-[10.5px] leading-none tracking-[0.12em] text-espresso uppercase"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}

          {story.links && story.links.length > 0 ? (
            <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
              {story.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Visit"
                    className="inline-flex items-center gap-2 border border-espresso bg-espresso px-3.5 py-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-cream uppercase transition-colors hover:bg-cream hover:text-espresso"
                  >
                    {link.label}
                    <span aria-hidden>↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          {story.images.length > 0 ? (
            <section className="mt-14 border-t border-espresso/15 pt-10" aria-labelledby={galleryId}>
              <div className="text-center">
                <h3
                  id={galleryId}
                  className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase"
                >
                  Photos{' '}
                  <span className="text-muted tabular-nums">
                    ({String(story.images.length).padStart(2, '0')})
                  </span>
                </h3>
                <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  Click any photo to enlarge
                </p>
              </div>
              <div className="mt-6">
                <StoryGallery images={story.images} storyTitle={story.title} />
              </div>
            </section>
          ) : null}

          {hasCredits ? (
            <section
              className="mx-auto mt-14 max-w-3xl border-t border-espresso/20 pt-10 text-center"
              aria-labelledby={creditsId}
            >
              <h3
                id={creditsId}
                className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase"
              >
                With thanks to
              </h3>

              {story.partnerGroups?.map((group) => (
                <div key={group.label ?? group.items.join('-')} className="mt-6">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    {group.label ?? 'Partners'}
                  </p>
                  <ul className="mt-3 flex flex-wrap justify-center gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center border border-espresso/30 bg-cream px-2.5 py-1.5 font-mono text-[10px] leading-none tracking-[0.1em] text-espresso uppercase"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {story.people && story.people.length > 0 ? (
                <div className="mt-8 border-t border-espresso/10 pt-8">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    Key people
                  </p>
                  <ul className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-4">
                    {story.people.map((person) => (
                      <li key={person.name} className="w-full sm:w-[calc(50%-0.75rem)]">
                        <span className="block text-[0.95rem] leading-snug font-medium text-espresso">
                          {person.name}
                        </span>
                        {person.role ? (
                          <span className="mt-1 block font-mono text-[9.5px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                            {person.role}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ) : null}

          <nav
            aria-label="More stories"
            className="mx-auto mt-14 grid max-w-3xl gap-3 border-t border-espresso/20 pt-8 sm:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => onNavigate(prev.slug)}
              data-cursor-label="Previous story"
              className="group border border-espresso/25 bg-cream p-4 text-left transition-colors hover:border-espresso hover:bg-sand"
            >
              <span className="block font-mono text-[10px] leading-none tracking-[0.14em] text-muted uppercase">
                <span aria-hidden>← </span>Previous story
              </span>
              <span className="mt-2.5 block font-display text-[1.05rem] leading-snug font-semibold tracking-[-0.015em] text-espresso group-hover:underline">
                {prev.title}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(next.slug)}
              data-cursor-label="Next story"
              className="group border border-espresso/25 bg-cream p-4 text-right transition-colors hover:border-espresso hover:bg-sand"
            >
              <span className="block font-mono text-[10px] leading-none tracking-[0.14em] text-muted uppercase">
                Next story <span aria-hidden>→</span>
              </span>
              <span className="mt-2.5 block font-display text-[1.05rem] leading-snug font-semibold tracking-[-0.015em] text-espresso group-hover:underline">
                {next.title}
              </span>
            </button>
          </nav>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onClose}
              data-cursor-label="Close story"
              className={navButtonClass}
            >
              <span aria-hidden>←</span>
              Close story
            </button>
          </div>
        </article>
      </div>
    </div>,
    document.body,
  )
}

/**
 * Deep-linked reading overlay: `#story/<slug>` opens the matching article.
 * Story links push a history entry so Back/Close returns to the page position;
 * direct visits clear the hash. Prev/Next swap the URL in place.
 */
export function StoryReader() {
  const [slug, setSlug] = useState<string | null>(slugFromHash)
  const triggerRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    const state = window.history.state as { fromSite?: boolean } | null
    if (state?.fromSite) {
      window.history.back()
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      setSlug(null)
    }
  }, [])

  const navigate = useCallback((next: string) => {
    if (!isStorySlug(next)) return
    const current = window.history.state as { fromSite?: boolean } | null
    window.history.replaceState(
      { ...(current && typeof current === 'object' ? current : {}), story: next },
      '',
      `#story/${next}`,
    )
    setSlug(next)
  }, [])

  useEffect(() => {
    const sync = () => setSlug(slugFromHash())

    const onOpen = (event: Event) => {
      const { slug: next, trigger } = (event as CustomEvent<StoryOpenDetail>).detail
      if (!next || !isStorySlug(next)) return
      triggerRef.current = trigger
      const current = window.history.state as { fromSite?: boolean } | null
      window.history.pushState(
        { ...(current && typeof current === 'object' ? current : {}), story: next, fromSite: true },
        '',
        `#story/${next}`,
      )
      setSlug(next)
    }

    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    window.addEventListener(STORY_OPEN_EVENT, onOpen)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
      window.removeEventListener(STORY_OPEN_EVENT, onOpen)
    }
  }, [])

  if (!slug) return null
  const story = getStory(slug)
  if (!story) return null

  const index = stories.findIndex((item) => item.slug === slug)
  const prev = stories[(index - 1 + stories.length) % stories.length]
  const next = stories[(index + 1) % stories.length]

  return (
    <StoryOverlay
      story={story}
      index={index}
      prev={prev}
      next={next}
      onNavigate={navigate}
      onClose={close}
      triggerRef={triggerRef}
    />
  )
}
