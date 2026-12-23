import type { ProjectItem } from '../../data/projects'
import { getProjectPath } from '../../router/hashRouter'

export interface ProjectCardProps {
  project: ProjectItem
}

/**
 * Reusable card displaying a single typed ProjectItem linked to its hash-routed detail page.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const detailPath = getProjectPath(project.slug)

  return (
    <article className="flex h-full flex-col rounded-xl border border-outline-variant bg-surface-lowest p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-on-surface-variant">
        <span className="text-tertiary uppercase">{project.category}</span>
        <span>{project.period}</span>
      </div>

      <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight text-on-surface">
        <a
          href={detailPath}
          className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {project.title}
        </a>
      </h3>

      <p className="mt-1 font-mono text-xs text-primary">Status: {project.status}</p>

      <p className="mt-3 text-sm leading-relaxed text-on-surface-variant sm:text-base">
        {project.summary}
      </p>

      {project.highlights.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-on-surface-variant">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {project.caveat && (
        <p className="mt-4 rounded-lg bg-surface-low px-3 py-2 text-xs leading-relaxed text-on-surface-variant">
          Note: {project.caveat}
        </p>
      )}

      <ul
        aria-label={`Technologies used in ${project.title}`}
        className="mt-auto flex flex-wrap gap-2 pt-5"
      >
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-outline-variant bg-surface-low px-2.5 py-1 font-mono text-xs text-on-surface-variant"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-4">
        <a
          href={detailPath}
          className="font-mono text-xs font-medium text-primary transition-colors hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          View project details →
        </a>

        {project.links && project.links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs font-medium text-on-surface-variant underline underline-offset-4 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
