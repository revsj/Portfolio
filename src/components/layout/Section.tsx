import { cn } from '../../lib/cn'

export function Container({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={cn('mx-auto w-full max-w-page px-margin', className)}>{children}</div>
}

export function CutDivider() {
  return <div className="cut-divider" aria-hidden="true" />
}

export function Section({
  id,
  index,
  label,
  meta,
  children,
  className,
  bodyClassName,
}: {
  id: string
  index: string
  label: string
  meta?: string
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn('py-section', className)}>
      <Container>
        <CutDivider />
        <div className="flex items-baseline justify-between gap-6 pt-1">
          <h2
            id={`${id}-heading`}
            className="font-mono text-label font-medium tracking-[0.16em] text-espresso uppercase"
          >
            <span aria-hidden className="mr-2 inline-block size-1.5 -translate-y-px bg-caramel" />
            <span>{index}</span>
            <span aria-hidden className="mx-2 text-espresso/35">
              /
            </span>
            {label}
          </h2>
          {meta ? (
            <p className="hidden font-mono text-label tracking-[0.14em] text-muted uppercase sm:block">
              {meta}
            </p>
          ) : null}
        </div>
        <div className={cn('mt-10 md:mt-14', bodyClassName)}>{children}</div>
      </Container>
    </section>
  )
}
