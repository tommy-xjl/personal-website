import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { HomeSectionId } from '../../router/hashRouter'
import { useTheme } from '../../theme/themeContext'

export interface HeaderProps {
  brandName: string
  routeKey?: string
  onNavigateSection?: (sectionId: HomeSectionId) => void
}

export type HeaderTone = 'dark' | 'light'

const NAV_ITEMS: readonly { label: string; sectionId: HomeSectionId; href: string }[] = [
  { label: 'Projects', sectionId: 'projects', href: '#projects' },
  { label: 'About', sectionId: 'about', href: '#about' },
  { label: 'Experience', sectionId: 'experience', href: '#experience' },
  { label: 'Resume', sectionId: 'resume', href: '#resume' },
  { label: 'Contact', sectionId: 'contact', href: '#contact' },
]

/**
 * Floating transparent navigation fixed at the top of the viewport.
 * Adapts foreground ink colors to match the underlying section's surface tone
 * while remaining completely transparent and fully opaque on text/controls.
 */
export function Header({ brandName, routeKey = 'home', onNavigateSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [tone, setTone] = useState<HeaderTone>('dark')
  const headerRef = useRef<HTMLElement>(null)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-header-tone]'))
    if (sections.length === 0) return

    let frameId = 0

    const updateTone = () => {
      frameId = 0
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 72
      const probeY = Math.max(24, headerHeight * 0.5)

      let nextTone: HeaderTone | null = null
      for (const section of sections) {
        const rect = section.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom > probeY) {
          const sectionTone = section.dataset.headerTone
          if (sectionTone === 'dark' || sectionTone === 'light') {
            nextTone = sectionTone
            break
          }
        }
      }

      if (nextTone) {
        setTone((prev) => (prev === nextTone ? prev : nextTone))
      }
    }

    const scheduleUpdate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateTone)
      }
    }

    updateTone()

    const observer = new IntersectionObserver(scheduleUpdate, {
      threshold: [0, 0.05, 0.25, 0.5, 0.75, 1],
    })
    sections.forEach((section) => observer.observe(section))

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [routeKey])

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: HomeSectionId,
    closeMenu = false,
  ) => {
    if (closeMenu) {
      setMenuOpen(false)
    }
    if (onNavigateSection && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      onNavigateSection(sectionId)
    }
  }

  const isDarkSurface = tone === 'dark'
  const brandColorClass = isDarkSurface
    ? 'text-hero-ink hover:text-lab-accent focus-visible:outline-lab-accent'
    : 'text-on-surface hover:text-primary focus-visible:outline-primary'
  const linkColorClass = isDarkSurface
    ? 'text-on-lab-surface hover:text-hero-ink focus-visible:outline-lab-accent'
    : 'text-on-surface hover:text-primary focus-visible:outline-primary'
  const controlButtonClass = isDarkSurface
    ? 'border-hero-ink/45 text-hero-ink hover:border-lab-accent hover:text-lab-accent focus-visible:outline-lab-accent'
    : 'border-on-surface/40 text-on-surface hover:border-primary hover:text-primary focus-visible:outline-primary'

  return (
    <header
      ref={headerRef}
      data-tone={tone}
      className="fixed inset-x-0 top-0 z-40 bg-transparent"
    >
      <div className="layout-frame flex items-center justify-between gap-4 py-[clamp(1.25rem,2.5svh,2rem)]">
        <a
          href="#hero"
          onClick={(event) => handleSectionClick(event, 'hero', true)}
          className={`text-base font-medium tracking-tight opacity-100 transition-colors duration-[var(--duration-state)] focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-[17px] ${brandColorClass}`}
        >
          {brandName}
        </a>

        <div className="flex items-center gap-[clamp(0.75rem,2vw,2rem)]">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-[clamp(1rem,2.2vw,2rem)] sm:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleSectionClick(event, item.sectionId)}
                className={`text-sm font-medium opacity-100 transition-colors duration-[var(--duration-state)] focus-visible:outline-2 focus-visible:outline-offset-4 ${linkColorClass}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`inline-flex cursor-pointer items-center rounded-full border bg-transparent px-3 py-1.5 font-mono text-xs font-medium opacity-100 transition-colors duration-[var(--duration-state)] focus-visible:outline-2 focus-visible:outline-offset-2 ${controlButtonClass}`}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border bg-transparent px-3.5 py-1.5 font-mono text-xs font-medium opacity-100 transition-colors duration-[var(--duration-state)] focus-visible:outline-2 focus-visible:outline-offset-2 sm:hidden ${controlButtonClass}`}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile primary"
          className="layout-frame sm:hidden"
        >
          <div
            className={`flex flex-col gap-1 rounded-2xl border p-3 ${
              isDarkSurface
                ? 'border-[#466460]/70 bg-[#101414]'
                : 'border-outline-variant bg-surface-lowest'
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleSectionClick(event, item.sectionId, true)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium opacity-100 transition-colors duration-[var(--duration-state)] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDarkSurface
                    ? 'text-on-lab-surface hover:bg-[#173532] hover:text-hero-ink focus-visible:outline-lab-accent'
                    : 'text-on-surface hover:bg-surface-low hover:text-primary focus-visible:outline-primary'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
