import type { MouseEvent } from 'react'

export interface NotFoundPageProps {
  rawPath?: string
  onReturnHome: () => void
}

export function NotFoundPage({ rawPath, onReturnHome }: NotFoundPageProps) {
  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      onReturnHome()
    }
  }

  return (
    <section
      data-header-tone="light"
      aria-labelledby="not-found-heading"
      className="min-h-[calc(100svh-5.5rem)] bg-surface pt-[clamp(7rem,14svh,10rem)] pb-[var(--section-py)] text-on-surface"
    >
      <div className="layout-frame">
        <p className="font-mono text-xs font-medium tracking-[0.1em] text-tertiary uppercase">
          404 / NOT FOUND
        </p>
        <h1
          id="not-found-heading"
          className="mt-3 font-serif text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-tight font-medium tracking-tight text-on-surface"
        >
          Page not found.
        </h1>
        <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-on-surface-variant">
          The requested path{rawPath ? ` (${rawPath})` : ''} does not match any page or project on this site.
        </p>
        <div className="mt-8">
          <a
            href="#/"
            onClick={handleHomeClick}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Return Home
          </a>
        </div>
      </div>
    </section>
  )
}
