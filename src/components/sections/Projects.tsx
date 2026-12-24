import { useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { PROJECT_SLUGS, moreProjects, projects } from '../../content/projects'
import type { Project } from '../../content/types'
import { useHashOpen } from '../../hooks/useHashOpen'
import { cn } from '../../lib/cn'
import { Section } from '../layout/Section'
import { Pending } from '../ui/Badge'

const PREVIEW_WIDTH = 300
const PREVIEW_HEIGHT = 210

const PREVIEW_OFFSET = 138

function clampPreview(x: number, y: number) {
  const pad = 16
  const vw = window.innerWidth
  const vh = window.innerHeight
  // Sit to the right of the pointer, clear of the cursor square + typed label.
  let left = x + PREVIEW_OFFSET
  if (left + PREVIEW_WIDTH > vw - pad) left = x - PREVIEW_WIDTH - PREVIEW_OFFSET
  left = Math.max(pad, left)
  const top = Math.max(76, Math.min(vh - PREVIEW_HEIGHT - pad, y - PREVIEW_HEIGHT / 2))
  return { left, top }
}

function PreviewContent({ project }: { project: Project }) {
  if (project.cover) {
    return (
      <div className="flex size-full flex-col">
        <img
          src={project.cover.src}
          alt=""
          className={cn(
            'depth-card min-h-0 w-full flex-1',
            project.cover.fit === 'contain' ? 'object-contain' : 'object-cover',
          )}
          style={project.cover.position ? { objectPosition: project.cover.position } : undefined}
        />
        <div className="flex items-center justify-between gap-3 border-t border-espresso/15 bg-cream px-3 py-2.5 font-mono text-[10px] font-medium tracking-[0.14em] text-espresso uppercase">
          <span>
            {project.index} — {project.name}
          </span>
          <span>Preview</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex size-full flex-col justify-between bg-espresso p-4">
      <div className="flex items-center justify-between font-mono text-[10px] font-medium tracking-[0.14em] text-sand uppercase">
        <span>{project.index} — Preview</span>
        <span>Project</span>
      </div>
      <p className="font-display text-[2rem] leading-[0.92] font-semibold tracking-[-0.03em] text-cream">
        {project.name}
      </p>
      <p className="font-mono text-[10px] tracking-[0.14em] text-sand uppercase">
        {project.focus.slice(0, 2).join(' · ')}
      </p>
    </div>
  )
}

function SheetLabel({ children }: { children: ReactNode }) {
  return (
    <h4 className="flex items-center gap-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
      <span aria-hidden className="size-1.5 shrink-0 bg-espresso" />
      {children}
    </h4>
  )
}

function ProjectSheet({
  project,
  total,
  onClose,
}: {
  project: Project
  total: number
  onClose: () => void
}) {
  const images = [...(project.cover ? [project.cover] : []), ...project.gallery]
  const banner = project.achievement ?? project.competition

  return (
    <div
      id={`work-${project.slug}`}
      role="region"
      aria-labelledby={`work-trigger-${project.slug}`}
      className="sheet-in border-t border-espresso/20 bg-sand px-4 py-7 md:px-6 md:py-10"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-muted uppercase">
          Project sheet — {project.index} / {String(total).padStart(2, '0')}
        </p>
        <button
          type="button"
          onClick={onClose}
          data-cursor-label="Close project"
          className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium tracking-[0.14em] text-espresso uppercase underline-offset-4 hover:underline"
        >
          Close
          <span aria-hidden className="text-[13px] leading-none">
            ✕
          </span>
        </button>
      </div>

      {banner ? (
        <div
          data-cursor-invert
          className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border border-espresso bg-espresso px-4 py-3.5 text-cream"
        >
          <span className="font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-sand uppercase">
            {project.achievement ? 'Recognition' : 'Competition'}
          </span>
          <span aria-hidden className="size-1.5 bg-sage" />
          <span className="font-display text-[1.05rem] leading-tight font-semibold tracking-[-0.01em] text-cream md:text-lg">
            {banner}
          </span>
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-12 gap-x-gutter gap-y-10 md:mt-10">
        <div className="col-span-12 md:col-span-7">
          <SheetLabel>Overview</SheetLabel>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-charcoal md:text-lg">
            {project.summary}
          </p>

          {project.features ? (
            <div className="mt-7">
              <SheetLabel>What it does</SheetLabel>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-baseline gap-2.5 text-[0.95rem] text-charcoal">
                    <span aria-hidden className="size-1.5 shrink-0 -translate-y-px bg-caramel" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-7">
            <SheetLabel>My contribution</SheetLabel>
            {project.contributions.length > 0 ? (
              <>
                <ul className="mt-3 grid gap-2">
                  {project.contributions.map((point) => (
                    <li key={point} className="flex items-baseline gap-2.5 text-[0.95rem] text-charcoal">
                      <span aria-hidden className="size-1.5 shrink-0 -translate-y-px bg-sage" />
                      {point}
                    </li>
                  ))}
                </ul>
                {project.contributionsNote ? (
                  <p className="mt-3 border-l-2 border-espresso/25 pl-3 text-sm leading-relaxed text-charcoal/85">
                    {project.contributionsNote}
                  </p>
                ) : null}
              </>
            ) : (
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <Pending>Contribution details — to be added</Pending>
                <span className="text-sm text-charcoal">
                  What I personally built will be listed here once confirmed.
                </span>
              </p>
            )}
          </div>
        </div>

        <div className="col-span-12 md:col-span-5">
          <SheetLabel>Tech used</SheetLabel>
          {project.stackUsed.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stackUsed.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center border border-espresso/25 bg-cream px-2.5 py-1.5 font-mono text-[10.5px] leading-none tracking-[0.12em] text-espresso uppercase"
                >
                  {tech}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3">
              <Pending>Stack — to be confirmed</Pending>
            </p>
          )}

          <div className="mt-7">
            <SheetLabel>Focus areas</SheetLabel>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.focus.map((area) => (
                <li
                  key={area}
                  className="inline-flex items-center border border-sage bg-sage px-2.5 py-1.5 font-mono text-[10.5px] leading-none tracking-[0.12em] text-charcoal uppercase"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <SheetLabel>Links</SheetLabel>
            {project.links.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-espresso bg-cream px-3 py-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-cream"
                    >
                      {link.label}
                      <span aria-hidden>↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3">
                <Pending>Repo / live links — to be added</Pending>
              </p>
            )}
          </div>
        </div>

        <div className="col-span-12">
          <SheetLabel>Gallery</SheetLabel>
          {images.length > 0 ? (
            <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image) => (
                <li key={image.src}>
                  <figure className="overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className={cn(
                        'depth-card aspect-[16/10] w-full border border-espresso/15 bg-cream',
                        image.fit === 'contain' ? 'object-contain' : 'object-cover',
                      )}
                      style={image.position ? { objectPosition: image.position } : undefined}
                    />
                    {image.caption ? (
                      <figcaption className="mt-2 font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">
                        {image.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-3 flex min-h-28 items-center justify-center border border-dashed border-espresso/30 px-4 py-8">
              <Pending>Screenshots &amp; documentation — to be added</Pending>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const { openSlug, toggle, close } = useHashOpen(PROJECT_SLUGS)
  const previewRef = useRef<HTMLDivElement>(null)
  const [previewProject, setPreviewProject] = useState<Project | null>(null)

  const hidePreview = () => {
    const el = previewRef.current
    if (el) el.style.opacity = '0'
  }

  const showPreview = (project: Project, event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse' || openSlug === project.slug) {
      hidePreview()
      return
    }
    const el = previewRef.current
    if (!el) return
    const { left, top } = clampPreview(event.clientX, event.clientY)
    el.style.transform = `translate3d(${left}px, ${top}px, 0)`
    el.style.opacity = '1'
    setPreviewProject((current) => (current?.slug === project.slug ? current : project))
  }

  return (
    <Section
      id="work"
      index="01"
      label="Projects"
      meta={`Selected work — ${String(projects.length).padStart(2, '0')} projects`}
    >
      <ul className="border-y border-espresso/20" onPointerLeave={hidePreview}>
        {projects.map((project) => {
          const isOpen = openSlug === project.slug
          return (
            <li key={project.slug} className="border-t border-espresso/20 first:border-t-0">
              <h3>
                <button
                  type="button"
                  id={`work-trigger-${project.slug}`}
                  aria-expanded={isOpen}
                  aria-controls={`work-${project.slug}`}
                  data-cursor-label={isOpen ? 'Close project' : 'Open project'}
                  onClick={() => {
                    hidePreview()
                    toggle(project.slug)
                  }}
                  onPointerMove={(event) => showPreview(project, event)}
                  onPointerLeave={hidePreview}
                  className={cn(
                    'group flex w-full items-start gap-4 px-2 py-6 text-left transition-colors duration-200 md:grid md:grid-cols-12 md:items-center md:gap-x-gutter md:px-4 md:py-8',
                    isOpen ? 'bg-sand' : 'hover:bg-sand/60',
                  )}
                >
                  <span className="hidden font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase md:col-span-1 md:block">
                    {project.index}
                  </span>

                  <span className="min-w-0 flex-1 md:col-span-5">
                    <span className="block font-mono text-[10.5px] leading-relaxed tracking-[0.13em] text-muted uppercase md:hidden">
                      {project.index} — {project.meta}
                    </span>
                    <span className="mt-3 block font-display text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1] font-semibold tracking-[-0.03em] text-espresso md:mt-0">
                      {project.name}
                    </span>
                    <span className="mt-3 block text-sm leading-snug text-charcoal md:hidden">
                      {project.achievement ?? project.tagline}
                    </span>
                  </span>

                  <span className="hidden md:col-span-4 md:block">
                    <span className="block font-mono text-[10.5px] leading-relaxed tracking-[0.13em] text-muted uppercase">
                      {project.meta}
                    </span>
                    <span className="mt-1.5 block text-[0.95rem] leading-snug text-charcoal">
                      {project.achievement ?? project.tagline}
                    </span>
                  </span>

                  <span className="flex shrink-0 justify-end md:col-span-2">
                    <span
                      aria-hidden
                      className={cn(
                        'flex size-10 items-center justify-center border transition-colors duration-200',
                        isOpen
                          ? 'border-espresso bg-espresso text-cream'
                          : 'border-espresso/30 text-espresso group-hover:border-espresso group-hover:bg-espresso group-hover:text-cream',
                      )}
                    >
                      <span className="relative block size-3.5">
                        <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                        <span
                          className={cn(
                            'absolute top-0 left-1/2 h-full w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-200',
                            isOpen && 'scale-y-0',
                          )}
                        />
                      </span>
                    </span>
                  </span>
                </button>
              </h3>

              {isOpen ? (
                <ProjectSheet project={project} total={projects.length} onClose={close} />
              ) : null}
            </li>
          )
        })}
      </ul>

      <div
        data-reveal
        className="mt-14 grid grid-cols-12 gap-x-gutter gap-y-4 border-t border-espresso pt-6 md:mt-20"
      >
        <div className="col-span-12 md:col-span-3">
          <h3 className="font-mono text-[10.5px] leading-none font-medium tracking-[0.16em] text-espresso uppercase">
            More projects
          </h3>
          <p className="mt-2 font-mono text-[10.5px] leading-relaxed tracking-[0.14em] text-muted uppercase">
            Earlier &amp; smaller builds
          </p>
        </div>
        <ul className="col-span-12 md:col-span-9">
          {moreProjects.map((item, i) => (
            <li
              key={item.name}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-espresso/15 py-4 first:pt-0 last:border-b-0 last:pb-0"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10.5px] tracking-[0.1em] text-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-display text-xl leading-tight font-semibold tracking-[-0.015em] text-espresso">
                    {item.name}
                  </p>
                  <p className="mt-1 font-mono text-[10.5px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                    {item.meta}
                    {item.note ? ` · ${item.note}` : ''}
                  </p>
                </div>
              </div>
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="Visit"
                  className="inline-flex items-center gap-2 border border-espresso bg-cream px-3 py-2 font-mono text-[10.5px] leading-none font-medium tracking-[0.14em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-cream"
                >
                  Visit
                  <span aria-hidden>↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Pending>Link to be added</Pending>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Hover preview — follows the pointer on mouse devices, hidden from assistive tech */}
      <div
        ref={previewRef}
        data-dot-overlay
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden overflow-hidden border border-espresso bg-cream opacity-0 shadow-none transition-opacity duration-150 md:block"
        style={{ width: PREVIEW_WIDTH, height: PREVIEW_HEIGHT }}
      >
        {previewProject ? <PreviewContent project={previewProject} /> : null}
      </div>
    </Section>
  )
}
