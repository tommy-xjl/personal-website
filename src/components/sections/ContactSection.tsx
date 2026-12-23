import { CONTACT_DATA, type ContactInfo } from '../../data/profile'

export interface ContactSectionProps {
  contact?: ContactInfo
}

export function ContactSection({ contact = CONTACT_DATA }: ContactSectionProps) {
  return (
    <section
      id="contact"
      data-header-tone="light"
      aria-labelledby="contact-heading"
      className="bg-surface py-[var(--section-py)]"
    >
      <div className="layout-frame flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-sans text-xs font-medium tracking-[0.08em] text-on-surface-variant uppercase sm:text-[13px]">
            07 / CONTACT
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-sans text-[length:var(--text-section-heading)] leading-tight font-bold tracking-tight text-on-surface"
          >
            Contact
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-on-surface-variant">
            {contact.note}
          </p>
          <p className="mt-2 text-sm text-on-surface-variant">{contact.emailNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="rounded-full bg-primary px-4 py-2 font-mono text-xs font-medium text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Email
            </a>
          )}
          {contact.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-outline-variant bg-surface-lowest px-4 py-2 font-mono text-xs font-medium text-on-surface transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
