import type { CSSProperties } from 'react'
import { creativeItems, creativeQuote } from '../../content/creative'
import type { CreativeItem } from '../../content/types'
import { Section } from '../layout/Section'
import { Pending } from '../ui/Badge'

function CreativeTile({ item, delay }: { item: CreativeItem; delay: number }) {
  const linkText = item.linkLabel ?? item.platform ?? 'View'

  const body = (
    <>
      {item.thumbnail ? (
        <img
          src={item.thumbnail.src}
          alt={item.thumbnail.alt}
          loading="lazy"
          className="mb-5 aspect-video w-full border border-espresso/15 object-cover"
        />
      ) : null}

      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-muted uppercase">
          {item.index}
        </span>
        <span className="text-right font-mono text-[10.5px] font-medium tracking-[0.14em] text-espresso uppercase">
          {item.category}
        </span>
      </div>

      <div className="mt-10">
        <p className="font-display text-[1.6rem] leading-[1.05] font-semibold tracking-[-0.025em] text-espresso">
          {item.title}
        </p>
        {item.note ? (
          <p className="mt-2 font-mono text-[10.5px] leading-relaxed tracking-[0.14em] text-muted uppercase">
            {item.note}
          </p>
        ) : null}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {item.url ? (
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium tracking-[0.14em] text-espresso uppercase">
            {linkText}
            <span
              aria-hidden
              className="inline-block text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </span>
        ) : (
          <Pending>Link to be added</Pending>
        )}
        {item.platform && item.url ? (
          <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
            {item.platform}
          </span>
        ) : null}
      </div>
    </>
  )

  const className =
    'group flex h-full min-h-[15.5rem] flex-col justify-between bg-sand p-5 transition-colors duration-200 md:p-6'

  return (
    <li data-reveal style={{ '--reveal-delay': `${delay}ms` } as CSSProperties} className="bg-espresso/15">
      {item.url ? (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="Open ↗"
          className={`${className} hover:bg-cream`}
        >
          {body}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <div className={className}>{body}</div>
      )}
    </li>
  )
}

export function Creative() {
  return (
    <Section
      id="creative"
      index="04"
      label="Creative Work"
      meta="Documentation · Content · Community"
    >
      <figure className="grid grid-cols-12 gap-x-gutter border-b border-espresso/20 pb-12 md:pb-16">
        <span
          aria-hidden
          className="col-span-12 mb-4 font-serif text-6xl leading-[0.6] text-espresso md:col-span-1 md:mb-0"
        >
          &ldquo;
        </span>
        <blockquote className="col-span-12 md:col-span-10">
          <p className="font-serif text-[clamp(1.8rem,3.9vw,3.35rem)] leading-[1.1] tracking-[-0.01em] text-espresso italic">
            {creativeQuote.text}
          </p>
        </blockquote>
        <figcaption className="col-span-12 mt-6 font-mono text-[10.5px] font-medium tracking-[0.14em] text-muted uppercase md:col-span-10 md:col-start-2">
          — {creativeQuote.source}
        </figcaption>
      </figure>

      <ul className="mt-10 grid gap-px border border-espresso/15 bg-espresso/15 sm:grid-cols-2">
        {creativeItems.map((item, i) => (
          <CreativeTile key={item.id} item={item} delay={(i % 2) * 70} />
        ))}
      </ul>
    </Section>
  )
}
