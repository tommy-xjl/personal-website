import { useCallback, useEffect, useRef, useState } from 'react'

export const HOME_SECTION_IDS = [
  'hero',
  'projects',
  'about',
  'education',
  'experience',
  'skills',
  'resume',
  'contact',
] as const

export type HomeSectionId = (typeof HOME_SECTION_IDS)[number]

export type AppRoute =
  | { type: 'home'; sectionId?: HomeSectionId }
  | { type: 'project'; slug: string }
  | { type: 'not-found'; rawPath: string }

function isHomeSectionId(value: string): value is HomeSectionId {
  return (HOME_SECTION_IDS as readonly string[]).includes(value)
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function getProjectPath(slug: string): string {
  return `#/projects/${encodeURIComponent(slug)}`
}

export function parseHash(rawHash: string): AppRoute {
  if (!rawHash || rawHash === '#' || rawHash === '#/') {
    return { type: 'home' }
  }

  if (rawHash.startsWith('#/')) {
    const normalized = rawHash.slice(1).replace(/\/+$/, '') || '/'
    if (normalized === '/') {
      return { type: 'home' }
    }

    const projectMatch = /^\/projects\/([^/]+)$/.exec(normalized)
    if (projectMatch) {
      return { type: 'project', slug: safeDecode(projectMatch[1]) }
    }

    return { type: 'not-found', rawPath: normalized }
  }

  const fragment = rawHash.slice(1)
  if (isHomeSectionId(fragment)) {
    return { type: 'home', sectionId: fragment }
  }

  return { type: 'not-found', rawPath: fragment }
}

export function scrollToSection(sectionId?: HomeSectionId): void {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth'

  if (!sectionId || sectionId === 'hero') {
    window.scrollTo({ top: 0, behavior })
    return
  }

  const target = document.getElementById(sectionId)
  if (target) {
    target.scrollIntoView({ behavior })
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHash(typeof window === 'undefined' ? '' : window.location.hash),
  )
  const pendingSectionRef = useRef<HomeSectionId | null>(null)

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash(window.location.hash))
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (route.type !== 'home') return

    const targetSection = pendingSectionRef.current ?? route.sectionId
    pendingSectionRef.current = null

    if (targetSection) {
      window.requestAnimationFrame(() => scrollToSection(targetSection))
    }
  }, [route])

  const navigateTo = useCallback((hashPath: string) => {
    if (window.location.hash === hashPath) {
      setRoute(parseHash(hashPath))
      return
    }
    window.location.hash = hashPath
  }, [])

  const navigateToSection = useCallback((sectionId: HomeSectionId) => {
    const current = parseHash(window.location.hash)
    if (current.type === 'home') {
      scrollToSection(sectionId)
      return
    }
    pendingSectionRef.current = sectionId
    window.location.hash = '#/'
  }, [])

  const routeKey =
    route.type === 'home'
      ? 'home'
      : route.type === 'project'
        ? `project:${route.slug}`
        : `not-found:${route.rawPath}`

  return { route, routeKey, navigateTo, navigateToSection }
}
