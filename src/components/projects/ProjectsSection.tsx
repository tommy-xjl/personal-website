import { PROJECTS, type ProjectItem } from '../../data/projects'
import { ProjectCard } from './ProjectCard'

export interface ProjectsSectionProps {
  projects?: readonly ProjectItem[]
}

/**
 * Renders the Selected Work grid directly from structured ProjectItem data.
 * Adding an entry to PROJECTS automatically renders an additional ProjectCard.
 */
export function ProjectsSection({ projects = PROJECTS }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      data-header-tone="light"
      aria-labelledby="projects-heading"
      className="border-b border-outline-variant bg-surface py-[var(--section-py)]"
    >
      <div className="layout-frame">
        <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
          01 / SELECTED WORK
        </p>
        <h2
          id="projects-heading"
          className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
        >
          From curiosity to discovery.
        </h2>

        {projects.length === 0 ? (
          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-on-surface-variant">
            Publicly shareable projects will be published here soon.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
