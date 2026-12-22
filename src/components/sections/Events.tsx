import type { CSSProperties } from 'react'
import { featuredEvents, otherEvents } from '../../content/events'
import { Section } from '../layout/Section'
import { Badge } from '../ui/Badge'

export function Events() {
  return (
    <Section
      id="events"
      index="03"
      label="Events"
      meta="Hosting · Speaking · Judging"
    >
      <ol className="ml-1.5 border-l border-espresso/25 pl-6 md:ml-2 md:pl-10">
        {featuredEvents.map((event, i) => (
          <li
            key={event.id}
            data-reveal
            style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}
            className="relative pb-12 last:pb-0 md:pb-16"
          >
            <span
              aria-hidden
              className="absolute top-1.5 -left-6 size-3 -translate-x-1/2 border border-espresso bg-cream md:-left-10"
            >
              <span
                className={
                  event.tone === 'sage'
                    ? 'block size-full bg-sage'
                    : event.tone === 'official'
                      ? 'block size-full bg-espresso'
                      : 'block size-full bg-caramel'
                }
              />
            </span>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-espresso uppercase">
                {event.dateLabel}
              </p>
              {event.badge ? <Badge tone={event.tone}>{event.badge}</Badge> : null}
            </div>

            <h3 className="mt-3.5 font-display text-[clamp(1.55rem,3vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.025em] text-espresso">
              {event.name}
            </h3>

            {event.location ? (
              <p className="mt-2.5 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
                <span aria-hidden className="size-1.5 shrink-0 bg-caramel" />
                {event.location}
              </p>
            ) : null}

            <div className="mt-4 grid max-w-5xl gap-x-8 gap-y-6 md:grid-cols-12">
              <ul className="grid content-start gap-2 md:col-span-7">
                {event.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-baseline gap-2.5 text-[0.95rem] leading-relaxed text-charcoal"
                  >
                    <span aria-hidden className="size-1.5 shrink-0 -translate-y-px bg-caramel" />
                    {point}
                  </li>
                ))}
              </ul>

              {event.image ? (
                <figure className="md:col-span-5">
                  <img
                    src={event.image.src}
                    alt={event.image.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full border border-espresso/15 bg-sand object-cover"
                  />
                </figure>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <div
        data-reveal
        className="mt-14 grid grid-cols-12 gap-x-gutter gap-y-4 border-t border-espresso pt-6 md:mt-20"
      >
        <h3 className="col-span-12 font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase md:col-span-3">
          Also in the room
        </h3>
        <ul className="col-span-12 md:col-span-9">
          {otherEvents.map((event, i) => (
            <li
              key={event.name}
              className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2.5 border-b border-espresso/15 py-4 first:pt-0 last:border-b-0 last:pb-0"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10.5px] tracking-[0.1em] text-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <span className="block text-[0.98rem] leading-snug text-charcoal">
                    {event.name}
                  </span>
                  {event.note ? (
                    <span className="mt-1 block text-sm leading-snug text-muted">{event.note}</span>
                  ) : null}
                </div>
              </div>
              {event.role || event.dateLabel || event.url ? (
                <span className="flex flex-wrap items-center gap-x-3 gap-y-2 pl-7 sm:pl-0">
                  {event.role ? <Badge tone="neutral">{event.role}</Badge> : null}
                  {event.dateLabel ? (
                    <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
                      {event.dateLabel}
                    </span>
                  ) : null}
                  {event.url ? (
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label="Watch reel"
                      className="inline-flex items-center gap-1.5 border-b border-espresso font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-espresso uppercase transition-colors hover:border-caramel hover:text-caramel"
                    >
                      {event.linkLabel ?? 'View'}
                      <span aria-hidden>↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : null}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
