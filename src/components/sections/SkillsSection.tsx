import { SKILLS_DATA, type SkillGroup } from '../../data/profile'

export interface SkillsSectionProps {
  groups?: readonly SkillGroup[]
}

export function SkillsSection({ groups = SKILLS_DATA }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      data-header-tone="light"
      aria-labelledby="skills-heading"
      className="border-b border-outline-variant bg-surface py-[var(--section-py)]"
    >
      <div className="layout-frame">
        <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
          05 / SKILLS
        </p>
        <h2
          id="skills-heading"
          className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
        >
          Technical Skills
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-outline-variant bg-surface-lowest p-6"
            >
              <h3 className="font-mono text-xs font-medium tracking-wider text-tertiary uppercase">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={`${group.id}-${skill}`}
                    className="rounded-full border border-outline-variant bg-surface-low px-3 py-1 text-xs text-on-surface-variant sm:text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
