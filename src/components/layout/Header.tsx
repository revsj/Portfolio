import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { NAV_ITEMS, SECTION_IDS, site } from '../../content/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/cn'
import { THEME_CHANGE_EVENT } from '../../lib/theme'
import { Container } from './Section'

export function Header() {
  const active = useActiveSection(SECTION_IDS)
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  const toggleTheme = (button: HTMLButtonElement) => {
    const next = !dark
    const root = document.documentElement
    const rect = button.getBoundingClientRect()
    root.style.setProperty('--theme-origin-x', `${rect.left + rect.width / 2}px`)
    root.style.setProperty('--theme-origin-y', `${rect.top + rect.height / 2}px`)

    const updateTheme = () => {
      root.dataset.theme = next ? 'dark' : 'light'
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
      setDark(next)
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', next ? '#2B2420' : '#F5ECE0')
      try {
        window.localStorage.setItem('portfolio-theme', next ? 'dark' : 'light')
      } catch {
        // The in-page theme still works when storage is unavailable.
      }
    }

    const startViewTransition = (
      document as Document & {
        startViewTransition?: (callback: () => void) => ViewTransition
      }
    ).startViewTransition

    if (startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startViewTransition.call(document, () => flushSync(updateTheme))
    } else {
      updateTheme()
    }
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-espresso/15 bg-cream/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <a
          href="#top"
          data-cursor-label="Back to top"
          className="group inline-flex items-center gap-2.5 font-display text-[0.98rem] font-semibold tracking-[-0.015em] text-espresso"
        >
          <span
            aria-hidden
            className="size-2 bg-sage transition-transform duration-200 group-hover:rotate-45"
          />
          {site.wordmark}
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="flex items-center gap-7 xl:gap-8">
            {NAV_ITEMS.map((item, i) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'group/nav inline-flex items-baseline gap-1.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors',
                      isActive ? 'text-espresso' : 'text-muted hover:text-espresso',
                    )}
                  >
                    <span className="text-[10px] tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={cn(
                        'border-b pb-0.5 transition-colors',
                        isActive
                          ? 'border-espresso'
                          : 'border-transparent group-hover/nav:border-espresso/40',
                      )}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="flex shrink-0 items-center gap-3 md:gap-5">
          <button
            type="button"
            aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
            aria-pressed={dark}
            onClick={(event) => toggleTheme(event.currentTarget)}
            className="inline-flex items-center gap-2 border border-espresso/25 px-2.5 py-2 font-mono text-[9px] font-medium tracking-[0.1em] text-espresso uppercase transition-colors hover:bg-sand sm:px-3 sm:text-[10px]"
          >
            <span aria-hidden>{dark ? '☼' : '◐'}</span>
            <span className="hidden sm:inline">{dark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
            className="-mr-1 inline-flex items-center gap-3 px-1 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-espresso uppercase lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={cn(
                  'absolute left-0 block h-[1.5px] w-full bg-espresso transition-transform duration-200',
                  open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0.5',
                )}
              />
              <span
                className={cn(
                  'absolute left-0 block h-[1.5px] w-full bg-espresso transition-transform duration-200',
                  open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0.5',
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-espresso bg-cream lg:hidden"
        >
          <Container className="py-4">
            <ol>
              {NAV_ITEMS.map((item, i) => (
                <li key={item.id} className="border-b border-espresso/15 last:border-b-0">
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between gap-4 py-4"
                  >
                    <span className="font-display text-[1.75rem] leading-none font-semibold tracking-[-0.02em] text-espresso">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
