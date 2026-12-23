import type { MouseEvent } from 'react'
import type { ProjectItem } from '../data/projects'

export interface ProjectDetailPageProps {
  project: ProjectItem
  onBackToProjects: () => void
}

/**
 * Reusable project detail view fed by a single typed ProjectItem.
 */
export function ProjectDetailPage({ project, onBackToProjects }: ProjectDetailPageProps) {
  const handleBackClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      onBackToProjects()
    }
  }

  return (
    <article
      data-header-tone="light"
      className="min-h-[calc(100svh-5.5rem)] bg-surface pt-[clamp(6rem,11svh,8rem)] pb-[var(--section-py)] text-on-surface"
    >
      <div className="layout-frame">
        <a
          href="#/"
          onClick={handleBackClick}
          className="inline-flex items-center font-mono text-xs font-medium text-primary transition-colors hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          ← Back to Projects
        </a>

        <header className="mt-6 border-b border-outline-variant pb-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-on-surface-variant">
            <span className="text-tertiary uppercase">{project.category}</span>
            <span>{project.period}</span>
            <span className="text-primary">Status: {project.status}</span>
          </div>

          <h1 className="mt-3 max-w-[26ch] font-serif text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-on-surface">
            {project.title}
          </h1>

          <p className="mt-3 text-sm font-medium text-on-surface-variant sm:text-base">
            {project.role} · {project.organization} ({project.location})
          </p>

          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-on-surface-variant sm:text-lg">
            {project.summary}
          </p>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section aria-labelledby="project-context-heading">
              <h2
                id="project-context-heading"
                className="font-mono text-xs font-medium tracking-wider text-tertiary uppercase"
              >
                Context
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-on-surface-variant">
                {project.problem}
              </p>
            </section>

            <section aria-labelledby="project-approach-heading">
              <h2
                id="project-approach-heading"
                className="font-mono text-xs font-medium tracking-wider text-tertiary uppercase"
              >
                Technical Approach
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-on-surface-variant">
                {project.approach.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="project-outcomes-heading">
              <h2
                id="project-outcomes-heading"
                className="font-mono text-xs font-medium tracking-wider text-tertiary uppercase"
              >
                Verified Outcomes
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-on-surface-variant">
                {project.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </section>

            {project.caveat && (
              <p className="rounded-xl border border-outline-variant bg-surface-low px-4 py-3 text-sm leading-relaxed text-on-surface-variant">
                Note: {project.caveat}
              </p>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-outline-variant bg-surface-lowest p-6">
              <h2 className="font-mono text-xs font-medium tracking-wider text-tertiary uppercase">
                Tools &amp; Domains
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-outline-variant bg-surface-low px-3 py-1 font-mono text-xs text-on-surface-variant"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {project.links && project.links.length > 0 && (
                <div className="mt-6 border-t border-outline-variant pt-5">
                  <h3 className="font-mono text-xs font-medium tracking-wider text-on-surface-variant uppercase">
                    Links
                  </h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-xs font-medium text-primary underline underline-offset-4 transition-colors hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 border-t border-outline-variant pt-5">
                <a
                  href="#/"
                  onClick={handleBackClick}
                  className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  ← Back to Projects
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  )
}
