import { useState, type KeyboardEvent, type MouseEvent } from 'react'
import { HERO_SCENES, type HeroScene, type HeroSceneId } from '../../data/heroScenes'
import { PROFILE, type ProfileData } from '../../data/profile'
import { HeroSceneVisual } from './HeroSceneVisual'

export interface HeroProps {
  profile?: ProfileData
  scenes?: readonly HeroScene[]
  initialSceneId?: HeroSceneId
  projectsHref?: string
  projectsLabel?: string
  onExploreProjects?: () => void
}

/**
 * Full-width fluid immersive Hero matching Reference P2's composition,
 * dark Concept C gradient, dot-matrix texture, and scene indicators.
 */
export function Hero({
  profile = PROFILE,
  scenes = HERO_SCENES,
  initialSceneId = 'physics',
  projectsHref = '#projects',
  projectsLabel = 'Explore my work',
  onExploreProjects,
}: HeroProps) {
  const [activeSceneId, setActiveSceneId] = useState<HeroSceneId>(initialSceneId)

  const activeIndex = Math.max(
    0,
    scenes.findIndex((scene) => scene.id === activeSceneId),
  )
  const activeScene = scenes[activeIndex] ?? scenes[0]

  const handleSceneKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (scenes.length === 0) return

    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % scenes.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + scenes.length) % scenes.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = scenes.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      setActiveSceneId(scenes[nextIndex].id)
    }
  }

  return (
    <section
      id="hero"
      data-header-tone="dark"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[var(--hero-min-height)] w-full flex-col justify-between overflow-hidden bg-lab-surface text-on-lab-surface"
    >

      {activeScene && (
        <div key={activeScene.id} className="transition-opacity duration-200">
          <HeroSceneVisual scene={activeScene} />
        </div>
      )}

      {/* Left-aligned editorial foreground integrated cleanly via shared .layout-frame */}
      <div className="layout-frame relative z-10 flex flex-1 items-center pt-[var(--hero-pt)] pb-[var(--hero-pb)]">
        <div className="w-full max-w-[min(100%,42rem)]">
          <p className="font-mono text-[length:var(--text-hero-eyebrow)] font-medium tracking-[0.14em] text-lab-accent/80 uppercase">
            {profile.heroEyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-[clamp(0.75rem,1.8svh,1.25rem)] font-serif text-[length:var(--text-hero-display)] leading-[0.93] font-medium tracking-[-0.025em] text-hero-ink"
          >
            {profile.firstName}
            <br />
            {profile.lastName}
          </h1>

          <p className="mt-[clamp(1.25rem,3svh,2rem)] max-w-[38ch] font-sans text-[length:var(--text-hero-intro)] leading-[1.48] font-normal text-on-lab-surface/95">
            {profile.heroStatement}
          </p>

          <div className="mt-[clamp(1.5rem,3.6svh,2.25rem)]">
            <a
              href={projectsHref}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                if (onExploreProjects && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                  event.preventDefault()
                  onExploreProjects()
                }
              }}
              className="inline-flex items-center justify-center rounded-full bg-hero-ink px-8 py-3.5 text-sm font-medium text-hero-green transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lab-accent sm:text-[15px]"
            >
              {projectsLabel}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom-centered minimal carousel scene indicators */}
      {activeScene && (
        <div className="relative z-10 flex flex-col items-center pb-[clamp(1.5rem,3.5svh,2.5rem)]">
          <p className="sr-only" aria-live="polite">
            Active visual scene: {activeScene.label} — {activeScene.caption}
          </p>

          <div
            role="tablist"
            aria-label="Hero visual scenes"
            className="flex items-center gap-2.5"
          >
            {scenes.map((scene, index) => {
              const isActive = scene.id === activeScene.id
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-label={`Show ${scene.label} scene`}
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveSceneId(scene.id)}
                  onKeyDown={(event) => handleSceneKeyDown(event, index)}
                  className="group cursor-pointer rounded-full p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lab-accent"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2.5 w-2.5 rounded-full transition-colors duration-150 ${
                      isActive
                        ? 'bg-hero-ink'
                        : 'bg-lab-accent/35 group-hover:bg-lab-accent/70'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
