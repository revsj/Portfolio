import type { BadgeTone } from '../../content/types'
import { cn } from '../../lib/cn'

export type { BadgeTone }

const TONES: Record<BadgeTone, string> = {
  official: 'border-espresso bg-espresso text-cream',
  incoming: 'border-espresso border-dashed bg-cream text-espresso',
  neutral: 'border-sand bg-sand text-espresso',
  sage: 'border-sage bg-sage text-charcoal',
  onDark: 'border-cream border-dashed bg-transparent text-cream',
}

export function Badge({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: BadgeTone
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center border px-2.5 py-1 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] whitespace-nowrap uppercase',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Small mono "to be added" marker used wherever real content is still pending. */
export function Pending({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center border border-dashed border-espresso/40 px-2.5 py-1.5 font-mono text-[10.5px] leading-none tracking-[0.14em] text-espresso uppercase',
        className,
      )}
    >
      {children}
    </span>
  )
}
