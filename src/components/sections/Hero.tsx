import { site } from '../../content/site'
import { Container } from '../layout/Section'
import { Portrait } from '../ui/Portrait'

function Squiggle() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 16"
      preserveAspectRatio="none"
      className="absolute -bottom-[0.12em] left-[-2%] h-[0.22em] w-[104%] overflow-visible"
    >
      <path
        d="M4 10 C 40 3, 72 14, 112 8 S 182 2, 224 9 S 272 13, 296 6"
        fill="none"
        stroke="var(--color-caramel)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20"
    >
      <div aria-hidden className="dot-field pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-espresso pb-4 font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
          <p className="text-espresso">Portfolio — 2026</p>
        </div>

        <div className="mt-10 grid grid-cols-12 items-start gap-x-gutter gap-y-14 md:mt-14">
          <div className="col-span-12 lg:col-span-8">
            <h1 id="hero-heading" className="text-display font-semibold text-espresso">
              <span className="block">Building with</span>
              <span className="block">technology,</span>
              <span className="block">growing through</span>
              <span className="block">
                <span className="relative isolate inline-block pr-[0.06em] font-serif text-[1.1em] leading-[0.9] font-normal tracking-[-0.02em] italic">
                  <span
                    aria-hidden
                    className="absolute inset-x-[-0.05em] bottom-[0.08em] -z-10 h-[0.3em] -rotate-[0.8deg] bg-sage/55"
                  />
                  community
                  <Squiggle />
                </span>
                <span>.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-md text-lg leading-relaxed text-charcoal md:mt-8 md:text-xl">
              {site.hero.subline}
            </p>

            <ul className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] font-medium tracking-[0.14em] text-espresso uppercase">
              {site.roles.map((role, i) => (
                <li key={role} className="flex items-center gap-3">
                  {i > 0 ? <span aria-hidden className="size-1.5 bg-caramel" /> : null}
                  {role}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 bg-espresso px-5 py-3.5 font-mono text-[11px] font-medium tracking-[0.14em] text-cream uppercase transition-colors duration-200 hover:bg-espresso/90"
              >
                See selected work
                <span aria-hidden className="text-[13px] leading-none">
                  ↓
                </span>
              </a>
            </div>

          </div>

          <figure className="col-span-12 mx-auto w-full max-w-sm sm:col-span-8 sm:col-start-3 md:col-span-6 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:max-w-none">
            <Portrait />

            <figcaption className="mt-3 font-mono text-[10.5px] leading-none tracking-[0.14em] text-muted uppercase">
              Fig. 01 — Revo Jalandoni
            </figcaption>

            <p className="mt-4 font-hand text-[1.3rem] leading-[1.15] text-espresso">
              still learning.
              <br />
              still showing up.
            </p>
          </figure>
        </div>
      </Container>
    </section>
  )
}
