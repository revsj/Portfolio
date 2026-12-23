import type { MouseEvent as ReactMouseEvent } from 'react'
import { cn } from '../../lib/cn'
import { openStory } from './storyEvents'

type StoryLinkProps = {
  slug: string
  /** Visual weight: solid button on cards, outline secondary, inline text link in lists */
  variant?: 'solid' | 'outline' | 'inline'
  label?: string
  className?: string
}

const base =
  'inline-flex items-center gap-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] uppercase transition-colors'

const variants = {
  solid:
    'border border-espresso bg-espresso px-3 py-2 text-cream hover:bg-cream hover:text-espresso',
  outline:
    'border border-espresso bg-cream px-3 py-2 text-espresso hover:bg-espresso hover:text-cream',
  inline:
    'border-b border-espresso text-espresso hover:border-caramel hover:text-caramel',
}

/**
 * Deep-linkable story trigger. Normal clicks open the reading overlay and push
 * `#story/<slug>`; modifier/middle clicks fall through to the URL.
 */
export function StoryLink({
  slug,
  variant = 'solid',
  label = 'Read the story',
  className,
}: StoryLinkProps) {
  const onClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    openStory(slug, event.currentTarget)
  }

  return (
    <a
      href={`#story/${slug}`}
      onClick={onClick}
      data-cursor-label="Read story"
      className={cn(base, variants[variant], className)}
    >
      {label}
      <span aria-hidden>→</span>
    </a>
  )
}
