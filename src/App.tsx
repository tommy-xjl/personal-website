import { Hero } from './components/hero/Hero'
import { Header } from './components/layout/Header'
import { PROFILE } from './data/profile'

function App() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-hero-ink focus:px-4 focus:py-2 focus:text-sm font-semibold focus:text-hero-green"
      >
        Skip to main content
      </a>

      <Header brandName={PROFILE.displayName} />

      <main id="main-content">
        <Hero />

        {/* Transition into light Concept C editorial body */}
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
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-on-surface-variant">
              Image-led engineering projects and applied research case studies will be added here in upcoming issues.
            </p>
          </div>
        </section>

        <section
          id="about"
          data-header-tone="light"
          aria-labelledby="about-heading"
          className="border-b border-outline-variant bg-surface-low py-[var(--section-py)]"
        >
          <div className="layout-frame">
            <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
              02 / BACKGROUND
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
            >
              About &amp; Education
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-on-surface-variant">
              {PROFILE.degree} at {PROFILE.institution} ({PROFILE.expectedGraduation}). Detailed academic background, experience, and research interests will be added here in upcoming issues.
            </p>
          </div>
        </section>

        <section
          id="contact"
          data-header-tone="light"
          aria-labelledby="contact-heading"
          className="bg-surface py-[var(--section-py)]"
        >
          <div className="layout-frame flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
                03 / CONNECT
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
              >
                Contact
              </h2>
              <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-on-surface-variant">
                Open to undergraduate research opportunities, engineering internships, and technical collaborations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.publicLinks.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-outline-variant bg-surface-lowest px-4 py-2 font-mono text-xs font-medium text-on-surface transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                GitHub
              </a>
              <a
                href={PROFILE.publicLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-outline-variant bg-surface-lowest px-4 py-2 font-mono text-xs font-medium text-on-surface transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
