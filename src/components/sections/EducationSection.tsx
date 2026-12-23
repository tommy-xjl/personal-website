import { EDUCATION_DATA, type EducationEntry } from '../../data/profile'

export interface EducationSectionProps {
  entries?: readonly EducationEntry[]
}

export function EducationSection({ entries = EDUCATION_DATA }: EducationSectionProps) {
  return (
    <section
      id="education"
      data-header-tone="light"
      aria-labelledby="education-heading"
      className="border-b border-outline-variant bg-surface py-[var(--section-py)]"
    >
      <div className="layout-frame">
        <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
          03 / EDUCATION
        </p>
        <h2
          id="education-heading"
          className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
        >
          Education
        </h2>

        <div className="mt-8 space-y-6">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="rounded-xl border border-outline-variant bg-surface-lowest p-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-sans text-xl font-semibold text-on-surface">
                  {entry.institution}
                </h3>
                <p className="font-mono text-xs text-tertiary">{entry.expectedGraduation}</p>
              </div>
              <p className="mt-1 text-base font-medium text-primary">{entry.degree}</p>
              <p className="mt-1 text-sm text-on-surface-variant">{entry.location}</p>

              <p className="mt-5 font-mono text-xs font-medium tracking-wider text-on-surface-variant uppercase">
                Relevant Coursework
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {entry.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-outline-variant bg-surface-low px-3 py-1 text-xs text-on-surface-variant sm:text-sm"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
