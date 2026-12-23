import { ABOUT_DATA, type AboutData } from '../../data/profile'

export interface AboutSectionProps {
  about?: AboutData
}

export function AboutSection({ about = ABOUT_DATA }: AboutSectionProps) {
  return (
    <section
      id="about"
      data-header-tone="light"
      aria-labelledby="about-heading"
      className="border-b border-outline-variant bg-surface-low py-[var(--section-py)]"
    >
      <div className="layout-frame">
        <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
          02 / ABOUT
        </p>
        <h2
          id="about-heading"
          className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
        >
          About
        </h2>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-on-surface-variant">
          {about.summary}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-mono text-xs font-medium tracking-wider text-tertiary uppercase">
              Research &amp; Academic Interests
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {about.researchInterests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-outline-variant bg-surface-lowest px-3 py-1 text-sm text-on-surface-variant"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-medium tracking-wider text-tertiary uppercase">
              Personal Interests
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {about.personalInterests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-outline-variant bg-surface-lowest px-3 py-1 text-sm text-on-surface-variant"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
