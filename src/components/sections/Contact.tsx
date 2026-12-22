import { site } from '../../content/site'
import { Container } from '../layout/Section'
import { LocalTime } from '../ui/LocalTime'

export function Contact() {
  return (
    <footer id="contact" data-cursor-invert className="bg-espresso text-cream" aria-labelledby="contact-heading">
      <Container className="pt-section pb-10 md:pb-12">
        <SectionHeading />

        <div className="mt-12 grid grid-cols-12 gap-x-gutter gap-y-12 md:mt-16">
          <div className="col-span-12 lg:col-span-8">
            <h3 className="font-display text-[clamp(2.35rem,6vw,5rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-cream">
              Let&rsquo;s build something —
              <br />
              or just{' '}
              <span className="font-serif text-[1.1em] leading-[0.9] font-normal tracking-[-0.02em] text-sand italic">
                say hi.
              </span>
            </h3>

            <p className="mt-7 max-w-lg text-lg leading-relaxed text-cream/85">
              Whether it&rsquo;s a project, a community initiative, or a conversation about
              technology — my inbox is open.
            </p>

            <div className="mt-9">
              {site.email ? (
                <a
                  href={`mailto:${site.email}`}
                  data-cursor-label="Email"
                  className="group inline-flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-cream/40 pb-1 font-display text-[clamp(1.35rem,3.1vw,2.5rem)] leading-tight font-semibold tracking-[-0.02em] text-cream transition-colors hover:border-cream"
                >
                  {site.email}
                  <span
                    aria-hidden
                    className="inline-block text-[0.75em] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    ↗
                  </span>
                </a>
              ) : (
                <div className="inline-flex flex-col gap-2.5 border border-dashed border-cream/40 px-4 py-3.5">
                  <span className="font-mono text-[10.5px] tracking-[0.14em] text-sand uppercase">
                    Email
                  </span>
                  <span className="font-display text-xl font-semibold tracking-[-0.02em] text-cream md:text-2xl">
                    Address to be added
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:col-start-10">
            <p className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-sand uppercase">
              Elsewhere
            </p>
            <ul className="mt-4 border-t border-cream/25">
              {site.socials.map((social) => (
                <li key={social.label} className="border-b border-cream/25">
                  {social.url ? (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label={`${social.label} ↗`}
                      className="group flex items-center justify-between gap-4 py-3.5 font-display text-xl font-medium tracking-[-0.01em] text-cream"
                    >
                      {social.label}
                      <span
                        aria-hidden
                        className="inline-block text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <span className="font-display text-xl font-medium tracking-[-0.01em] text-cream">
                        {social.label}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.14em] text-sand uppercase">
                        Link to be added
                      </span>
                    </div>
                  )}
                </li>
              ))}
              {site.cv ? (
                <li className="border-b border-cream/25">
                  <a
                    href={site.cv}
                    download="revo-jalandoni-cv.pdf"
                    data-cursor-label="Download CV"
                    className="group flex items-center justify-between gap-4 py-3.5 font-display text-xl font-medium tracking-[-0.01em] text-cream"
                  >
                    Download CV
                    <span
                      aria-hidden
                      className="inline-block text-base transition-transform duration-200 group-hover:translate-y-0.5"
                    >
                      ↓
                    </span>
                    <span className="sr-only">(PDF download)</span>
                  </a>
                </li>
              ) : null}
            </ul>

            <p className="mt-6 flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.14em] text-sand uppercase">
              <span aria-hidden className="size-1.5 animate-pulse bg-sage motion-reduce:animate-none" />
              {site.status}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3.5 border-t border-cream/25 pt-5 font-mono text-[10.5px] tracking-[0.14em] text-sand uppercase md:mt-24 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-8">
          <p>© 2026 {site.fullName}</p>
          <p className="hidden xl:block">Built with React, TypeScript &amp; Tailwind CSS</p>
          <p className="flex items-center gap-2.5">
            <span>
              {site.locationShort} — {site.timezoneLabel}
            </span>
            <span aria-hidden className="size-1 bg-sand/50" />
            <LocalTime className="tabular-nums text-cream" />
          </p>
          <a
            href="#top"
            data-cursor-label="Back to top"
            className="group inline-flex items-center gap-2 self-start text-cream uppercase underline-offset-4 hover:underline md:self-auto"
          >
            Back to top
            <span
              aria-hidden
              className="inline-block text-[13px] leading-none transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </a>
        </div>
      </Container>
    </footer>
  )
}

function SectionHeading() {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-cream/30 pt-4">
      <h2
        id="contact-heading"
        className="font-mono text-label font-medium tracking-[0.16em] text-cream uppercase"
      >
        <span aria-hidden className="mr-2 inline-block size-1.5 -translate-y-px bg-sage" />
        06
        <span aria-hidden className="mx-2 text-cream/50">
          /
        </span>
        Contact
      </h2>
      <p className="hidden font-mono text-label tracking-[0.14em] text-sand uppercase sm:block">
        Let&rsquo;s connect
      </p>
    </div>
  )
}
