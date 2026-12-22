import type { CSSProperties } from 'react'
import { about, certifications, toolkit } from '../../content/about'
import { site } from '../../content/site'
import { cn } from '../../lib/cn'
import { Section } from '../layout/Section'
import { Portrait } from '../ui/Portrait'

const GROUP_MARKERS = [
  'bg-sage', // used in completed projects
  'bg-espresso', // workshop exposure
  'bg-caramel', // working knowledge
  'border-2 border-sage bg-transparent', // in training
  'border-2 border-espresso bg-transparent', // working style
  'border-2 border-caramel bg-transparent', // community & creative
]

export function About() {
  return (
    <Section
      id="about"
      index="05"
      label="About & Toolkit"
      meta="Education · Toolkit · Recognition"
    >
      <div className="grid grid-cols-12 gap-x-gutter gap-y-12">
        <div className="col-span-12 lg:col-span-5" data-reveal>
          <div className="relative max-w-md">
            <Portrait />
            <p className="mt-4 flex items-center justify-end gap-2 font-hand text-[1.3rem] leading-none text-espresso">
              consistency over intensity
              <svg
                aria-hidden
                viewBox="0 0 48 24"
                className="h-5 w-9 shrink-0 text-caramel"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M44 12 C 34 4, 18 4, 5 13" />
                <path d="M12 6 L 4 13 L 13 18" />
              </svg>
            </p>
          </div>

          <div className="mt-10 max-w-md border-t border-espresso pt-4">
            <p className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-espresso uppercase">
              Education
            </p>
            <p className="mt-3 font-display text-2xl leading-[1.05] font-semibold tracking-[-0.02em] text-espresso">
              {about.education.qualification}
            </p>
            <p className="mt-1.5 text-[0.98rem] text-charcoal">{about.education.institution}</p>
            <p className="mt-2 font-mono text-[10.5px] leading-relaxed tracking-[0.14em] text-muted uppercase">
              {about.education.note}
            </p>
          </div>
        </div>

        <div
          className="col-span-12 lg:col-span-6 lg:col-start-7"
          data-reveal
          style={{ '--reveal-delay': '90ms' } as CSSProperties}
        >
          <p className="font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.3] font-medium tracking-[-0.015em] text-charcoal">
            {about.bio[0]}
          </p>
          <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-charcoal md:text-[1.06rem]">
            {about.bio[1]}
          </p>

          <div className="mt-10">
            <p className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-espresso uppercase">
              What keeps me going
            </p>
            <ul className="mt-4 grid border-t border-espresso/20 sm:grid-cols-2">
              {about.values.map((value, i) => (
                <li
                  key={value}
                  className="flex items-baseline gap-3 border-b border-espresso/20 py-3.5 sm:odd:pr-6"
                >
                  <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-semibold tracking-[-0.015em] text-espresso">
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 max-w-xl font-serif text-xl leading-snug text-espresso italic md:text-2xl">
            &ldquo;{site.hero.subline}&rdquo;
          </p>
        </div>
      </div>

      <div className="mt-16 md:mt-24" data-reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-espresso pb-4">
          <h3 className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
            Toolkit
          </h3>
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
            Grouped by level of exposure — kept honest on purpose
          </p>
        </div>

        <div className="grid gap-x-gutter gap-y-12 pt-8 md:grid-cols-2 lg:grid-cols-3">
          {toolkit.map((group, groupIndex) => (
            <div key={group.label}>
              <h4 className="flex items-start gap-2.5 font-mono text-[10.5px] leading-[1.4] font-medium tracking-[0.16em] text-espresso uppercase">
                <span
                  aria-hidden
                  className={cn(
                    'mt-px size-2.5 shrink-0',
                    GROUP_MARKERS[groupIndex % GROUP_MARKERS.length],
                  )}
                />
                <span>
                  {group.label}
                  {group.note ? (
                    <span className="mt-1 block text-[10.5px] font-normal tracking-[0.14em] text-muted">
                      {group.note}
                    </span>
                  ) : null}
                </span>
              </h4>

              <div className="mt-5 space-y-6">
                {group.rows.map((row) => (
                  <div key={row.label ?? 'default'}>
                    {row.label ? (
                      <p className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                        {row.label}
                      </p>
                    ) : null}
                    <ul className="flex flex-wrap gap-2">
                      {row.items.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center border border-espresso/15 bg-cream px-3 py-2 text-[0.9rem] leading-none text-charcoal"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 md:mt-24" data-reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-espresso pb-4">
          <h3 className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
            Certifications &amp; recognition
          </h3>
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
            NASA · AWS · Microsoft Learn
          </p>
        </div>

        <dl className="border-b border-espresso/20">
          {certifications.map((group) => (
            <div
              key={group.source}
              className="grid grid-cols-12 gap-x-gutter gap-y-3 border-t border-espresso/20 py-5 first:border-t-0 md:py-6"
            >
              <dt className="col-span-12 font-mono text-[10.5px] leading-[1.6] font-medium tracking-[0.14em] text-espresso uppercase md:col-span-3">
                {group.source}
              </dt>
              <dd className="col-span-12 md:col-span-9">
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center border border-espresso/15 bg-cream px-3 py-2 text-[0.88rem] leading-tight text-charcoal"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
