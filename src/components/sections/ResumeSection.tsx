import { RESUME_DATA, type ResumeInfo } from '../../data/profile'

export interface ResumeSectionProps {
  resume?: ResumeInfo
}

export function ResumeSection({ resume = RESUME_DATA }: ResumeSectionProps) {
  return (
    <section
      id="resume"
      data-header-tone="light"
      aria-labelledby="resume-heading"
      className="border-b border-outline-variant bg-surface-low py-[var(--section-py)]"
    >
      <div className="layout-frame flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
            06 / RESUME
          </p>
          <h2
            id="resume-heading"
            className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
          >
            Resume
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-on-surface-variant">
            {resume.note}
          </p>
        </div>

        <div className="shrink-0">
          {resume.href ? (
            <a
              href={resume.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Download Resume
            </a>
          ) : (
            <p className="rounded-full border border-outline-variant bg-surface-lowest px-4 py-2 font-mono text-xs text-on-surface-variant">
              {resume.statusLabel}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
