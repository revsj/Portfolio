import { site } from '../../content/site'

const COPIES = [0, 1] as const
const REPEATS = 3

/** Sand band with Revo's central message — the page's one kinetic element. */
export function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-espresso bg-sand py-4 md:py-5">
      <p className="sr-only">{site.motto.join('. ')}.</p>

      <div aria-hidden className="marquee-track flex w-max">
        {COPIES.map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {Array.from({ length: REPEATS }).flatMap((_, repeat) =>
              site.motto.map((phrase) => (
                <span
                  key={`${copy}-${repeat}-${phrase}`}
                  className="flex items-center font-mono text-[0.8rem] font-medium tracking-[0.16em] text-espresso uppercase md:text-[0.95rem]"
                >
                  <span className="px-5 md:px-7">{phrase}</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="size-3.5 shrink-0 text-caramel md:size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  >
                    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
                  </svg>
                </span>
              )),
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
