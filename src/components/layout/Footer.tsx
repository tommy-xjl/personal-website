import { CONTACT_DATA, PROFILE, type ContactInfo } from '../../data/profile'

export interface FooterProps {
  displayName?: string
  contact?: ContactInfo
}

/**
 * Slim closing dark Concept C green footer echoing the Hero surface.
 */
export function Footer({ displayName = PROFILE.displayName, contact = CONTACT_DATA }: FooterProps) {
  return (
    <footer
      data-header-tone="dark"
      aria-label="Site footer"
      className="py-7 text-on-lab-surface sm:py-8"
      style={{
        background:
          'linear-gradient(125deg, color-mix(in srgb, #101414 45%, #173532) 0%, #173532 62%, color-mix(in srgb, #173532 75%, #101414) 100%)',
      }}
    >
      <div className="layout-frame flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <p className="font-sans text-lg font-medium tracking-tight text-hero-ink sm:text-xl">
            Let&apos;s connect.
          </p>
          <p className="text-xs text-on-lab-surface/70 sm:text-sm">© {displayName}</p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {contact.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-normal text-on-lab-surface/90 transition-colors duration-[var(--duration-state)] hover:text-lab-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lab-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
