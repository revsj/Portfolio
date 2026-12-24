import type { CSSProperties } from 'react'
import { about, certifications, toolkit } from '../../content/about'
import { site } from '../../content/site'
import { cn } from '../../lib/cn'
import { Section } from '../layout/Section'
import { CertificateGallery } from '../ui/CertificateGallery'
import { Portrait } from '../ui/Portrait'

export function About() {
  return (
    <Section
      id="about"
      index="04"
      label="About"
    >
      <div className="grid grid-cols-12 gap-x-gutter gap-y-12">
        <div className="col-span-12 lg:col-span-5" data-reveal>
          <div className="relative max-w-md">
            <Portrait image={site.aboutPortrait} />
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
          <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-charcoal md:text-[1.06rem]">
            {about.philosophy}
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
        </div>
      </div>

      <div className="mt-16 md:mt-24" data-reveal>
        <div className="border-b border-espresso pb-4">
          <h2 className="font-display text-h2 font-semibold tracking-[-0.03em] text-espresso">
            Toolkit
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-4 pt-6 md:pt-8">
          {toolkit.map((group, groupIndex) => (
            <section
              key={group.label}
              aria-labelledby={`toolkit-group-${groupIndex + 1}`}
              className={cn(
                'col-span-12 min-w-0 border border-espresso/20 p-5 md:p-7',
                groupIndex === 0
                  ? 'bg-sand lg:col-span-7'
                  : groupIndex === 1
                    ? 'bg-cream lg:col-span-5'
                    : 'bg-cream lg:col-span-12',
              )}
            >
              <h3
                id={`toolkit-group-${groupIndex + 1}`}
                className={cn(
                  'flex items-baseline gap-3 font-display font-semibold tracking-[-0.025em] text-espresso',
                  groupIndex === 0 ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl',
                )}
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-sm font-medium tracking-[0.08em] text-muted"
                >
                  {String(groupIndex + 1).padStart(2, '0')}
                </span>
                {group.label}
              </h3>

              <ul
                className="mt-5 flex flex-wrap gap-2.5"
                aria-labelledby={`toolkit-group-${groupIndex + 1}`}
              >
                {group.rows.flatMap((row) => row.items).map((item) => (
                  <li
                    key={item}
                    className={cn(
                      'inline-flex items-center border border-espresso/20 bg-cream px-3 py-2.5 leading-snug text-charcoal',
                      groupIndex === 0 ? 'text-[0.95rem] md:text-base' : 'text-[0.9rem]',
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div className="mt-16 md:mt-24" data-reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-espresso pb-4">
          <h3 className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
            Certifications &amp; recognition
          </h3>
        </div>

        <div className="mt-2">
          <CertificateGallery groups={certifications} />
        </div>
      </div>
    </Section>
  )
}
