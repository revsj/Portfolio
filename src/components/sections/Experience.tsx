import type { CSSProperties, ReactNode } from 'react'
import { campaignFeature, experienceGroups } from '../../content/experience'
import { Section } from '../layout/Section'
import { Badge } from '../ui/Badge'

function BlockLabel({ children }: { children: ReactNode }) {
  return (
    <h4 className="flex items-center gap-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
      <span aria-hidden className="size-1.5 shrink-0 bg-espresso" />
      {children}
    </h4>
  )
}

function CampaignFeature() {
  const campaign = campaignFeature

  return (
    <div data-reveal className="border border-espresso bg-sand p-5 md:p-8">
      <div className="grid grid-cols-12 gap-x-gutter gap-y-8">
        <div className="col-span-12 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-espresso uppercase">
              {campaign.period}
            </span>
            <Badge tone={campaign.tone}>{campaign.badge}</Badge>
            <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
              {campaign.type}
            </span>
          </div>

          <h3 className="mt-4 font-display text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.025em] text-espresso">
            {campaign.role}
          </h3>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-charcoal">{campaign.org}</p>

          <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-charcoal">
            {campaign.about}
          </p>

          <blockquote className="mt-5 max-w-2xl border-l-2 border-caramel pl-4 font-serif text-xl leading-snug text-espresso italic md:text-2xl">
            {campaign.quote}
          </blockquote>
        </div>

        <figure className="col-span-12 lg:col-span-5">
          {campaign.image ? (
            <img
              src={campaign.image.src}
              alt={campaign.image.alt}
              loading="lazy"
              className="aspect-[16/10] w-full border border-espresso/20 object-cover"
            />
          ) : null}
        </figure>

        <div className="col-span-12 md:col-span-7">
          <BlockLabel>What I did</BlockLabel>
          <ol className="mt-4 grid gap-3">
            {campaign.whatDid.map((step, i) => (
              <li key={step} className="flex items-baseline gap-3 text-[0.95rem] leading-relaxed text-charcoal">
                <span className="shrink-0 font-mono text-[10.5px] tracking-[0.12em] text-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="col-span-12 md:col-span-5">
          <BlockLabel>Scope</BlockLabel>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-charcoal">{campaign.scope}</p>

          <div className="mt-7">
            <BlockLabel>Skills</BlockLabel>
            <ul className="mt-3 flex flex-wrap gap-2">
              {campaign.skills.map((skill) => (
                <li
                  key={skill}
                  className="inline-flex items-center border border-espresso/25 bg-cream px-2.5 py-1.5 font-mono text-[10.5px] leading-none tracking-[0.12em] text-espresso uppercase"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience & Leadership"
      meta="Campaign · Roles · Leadership"
    >
      <CampaignFeature />

      <div className="mt-16 space-y-14 md:mt-24 md:space-y-20">
        {experienceGroups.map((group) => (
          <div key={group.id} data-reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-espresso pb-4">
              <h3 className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
                {group.label}
              </h3>
              {group.note ? (
                <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
                  {group.note}
                </p>
              ) : null}
            </div>

            <ol className="border-b border-espresso/20">
              {group.items.map((item, i) => (
                <li
                  key={item.id}
                  data-reveal
                  style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}
                  className="grid grid-cols-12 gap-x-gutter gap-y-4 border-t border-espresso/20 py-7 first:border-t-0 md:py-9"
                >
                  <div className="col-span-12 flex flex-wrap items-center gap-x-4 gap-y-3 lg:col-span-2 lg:flex-col lg:items-start lg:justify-start">
                    <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-espresso uppercase">
                      {item.period}
                    </span>
                    {item.badge ? (
                      <Badge tone={item.tone} className="lg:hidden">
                        {item.badge}
                      </Badge>
                    ) : null}
                  </div>

                  <div className="col-span-12 lg:col-span-7">
                    <h4 className="font-display text-[clamp(1.4rem,2.3vw,1.95rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-espresso">
                      {item.role}
                    </h4>
                    <p className="mt-1.5 text-[0.98rem] text-charcoal">{item.org}</p>
                    {item.context ? (
                      <p className="mt-1 font-mono text-[10.5px] tracking-[0.13em] text-muted uppercase">
                        {item.context}
                      </p>
                    ) : null}

                    {item.note ? (
                      <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-charcoal">
                        {item.note}
                      </p>
                    ) : null}

                    {item.points.length > 0 ? (
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-baseline gap-2.5 text-[0.95rem] leading-relaxed text-charcoal"
                          >
                            <span aria-hidden className="size-1.5 shrink-0 -translate-y-px bg-caramel" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {item.links && item.links.length > 0 ? (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.links.map((link) => (
                          <li key={link.url}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor-label="Visit"
                              className="inline-flex items-center gap-2 border border-espresso bg-cream px-3 py-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-cream"
                            >
                              {link.label}
                              <span aria-hidden>↗</span>
                              <span className="sr-only">(opens in a new tab)</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="hidden lg:col-span-3 lg:flex lg:items-start lg:justify-end">
                    {item.badge ? <Badge tone={item.tone}>{item.badge}</Badge> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  )
}
