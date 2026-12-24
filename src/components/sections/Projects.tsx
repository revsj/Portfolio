import type { ReactNode } from 'react'
import { PROJECT_SLUGS, moreProjects, projects } from '../../content/projects'
import type { Project } from '../../content/types'
import { useHashOpen } from '../../hooks/useHashOpen'
import { cn } from '../../lib/cn'
import { Section } from '../layout/Section'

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

          {project.contributions.length > 0 ? (
            <div className="mt-7">
              <SheetLabel>My contribution</SheetLabel>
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
            </div>
          ) : null}
        </div>

        <div className="col-span-12 md:col-span-5">
          {project.stackUsed.length > 0 ? (
            <>
              <SheetLabel>Tech used</SheetLabel>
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
            </>
          ) : null}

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

          {project.teamMembers?.length ? (
            <div className="mt-7">
              <SheetLabel>Team members</SheetLabel>
              <ul className="mt-3 grid gap-2">
                {project.teamMembers.map((member) => (
                  <li key={member} className="flex items-baseline gap-2.5 text-[0.95rem] text-charcoal">
                    <span aria-hidden className="size-1.5 shrink-0 -translate-y-px bg-caramel" />
                    {member}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.links.length > 0 ? (
            <div className="mt-7">
              <SheetLabel>Links</SheetLabel>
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
            </div>
          ) : null}
        </div>

        {images.length > 0 ? (
          <div className="col-span-12">
            <SheetLabel>Gallery</SheetLabel>
            <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image) => (
                <li key={image.src}>
                  <figure className="overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className={cn(
                        'aspect-[16/10] w-full border border-espresso/15 bg-cream',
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
          </div>
        ) : null}
      </div>
    </div>
  )
}

export function Projects() {
  const { openSlug, toggle, close } = useHashOpen(PROJECT_SLUGS)

  return (
    <Section
      id="work"
      index="01"
      label="Projects"
      meta={`Selected work — ${String(projects.length).padStart(2, '0')} projects`}
    >
      <ul className="border-y border-espresso/20">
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
                  onClick={() => toggle(project.slug)}
                  className={cn(
                    'group flex w-full items-start gap-4 px-2 py-6 text-left transition-colors duration-200 md:grid md:grid-cols-12 md:items-center md:gap-x-gutter md:px-4 md:py-8',
                    isOpen ? 'bg-sand' : 'hover:bg-sand/60',
                  )}
                >
                  <span className="hidden font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase md:col-span-1 md:block">
                    {project.index}
                  </span>

                  <span className="min-w-0 flex-1 md:col-span-4">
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

                  <span className="hidden md:col-span-3 md:block">
                    <span className="block font-mono text-[10.5px] leading-relaxed tracking-[0.13em] text-muted uppercase">
                      {project.meta}
                    </span>
                    <span className="mt-1.5 block text-[0.95rem] leading-snug text-charcoal">
                      {project.achievement ?? project.tagline}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="hidden min-w-0 overflow-hidden border border-transparent bg-transparent transition-colors duration-200 group-hover:border-espresso/15 group-hover:bg-cream md:col-span-3 md:block"
                  >
                    {!openSlug && project.cover ? (
                      <span className="block aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={project.cover.src}
                          alt=""
                          className={cn(
                            'size-full object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100',
                            project.cover.fit === 'contain' && 'object-contain',
                          )}
                          style={
                            project.cover.position
                              ? { objectPosition: project.cover.position }
                              : undefined
                          }
                        />
                      </span>
                    ) : null}
                  </span>

                  <span className="flex shrink-0 justify-end md:col-span-1">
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
              ) : null}
            </li>
          ))}
        </ul>
      </div>

    </Section>
  )
}
