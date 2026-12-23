import { EXPERIENCE_DATA, type ExperienceEntry } from '../../data/profile'

export interface ExperienceSectionProps {
  entries?: readonly ExperienceEntry[]
}

export function ExperienceSection({ entries = EXPERIENCE_DATA }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      data-header-tone="light"
      aria-labelledby="experience-heading"
      className="border-b border-outline-variant bg-surface-low py-[var(--section-py)]"
    >
      <div className="layout-frame">
        <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
          04 / EXPERIENCE
        </p>
        <h2
          id="experience-heading"
          className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
        >
          Experience
        </h2>

        <div className="mt-8 space-y-5">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="rounded-xl border border-outline-variant bg-surface-lowest p-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-sans text-lg font-semibold text-on-surface sm:text-xl">
                  {entry.role}
                </h3>
                <p className="font-mono text-xs text-tertiary">{entry.period}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                {entry.organization} · {entry.location}
              </p>

              {entry.maturityNote && (
                <p className="mt-2 font-mono text-xs text-on-surface-variant">
                  Status: {entry.maturityNote}
                </p>
              )}

              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-on-surface-variant">
                {entry.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {entry.caveat && (
                <p className="mt-4 rounded-lg bg-surface-low px-3 py-2 text-xs leading-relaxed text-on-surface-variant">
                  Note: {entry.caveat}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
