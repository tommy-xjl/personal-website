import { useEffect, useRef } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { PROFILE } from './data/profile'
import { getProjectBySlug } from './data/projects'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { useHashRoute } from './router/hashRouter'

const BASE_TITLE = `${PROFILE.displayName} — Computer Science & Physics`
const BASE_DESCRIPTION =
  'Jialiang Xie — Computer Science and Physics undergraduate at the University of British Columbia exploring robotics, computational physics, quantum mechanics, and physical AI.'

function updateMetaDescription(content: string): void {
  const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (tag) {
    tag.content = content
  }
}

function App() {
  const { route, routeKey, navigateTo, navigateToSection } = useHashRoute()
  const mainRef = useRef<HTMLElement>(null)
  const activeProject = route.type === 'project' ? getProjectBySlug(route.slug) : undefined

  useEffect(() => {
    if (route.type === 'home') {
      document.title = BASE_TITLE
      updateMetaDescription(BASE_DESCRIPTION)
      return
    }

    if (route.type === 'project' && activeProject) {
      document.title = `${activeProject.title} — ${PROFILE.displayName}`
      updateMetaDescription(activeProject.summary)
    } else {
      document.title = `Page Not Found — ${PROFILE.displayName}`
      updateMetaDescription(BASE_DESCRIPTION)
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
    mainRef.current?.focus({ preventScroll: true })
  }, [route, activeProject])

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-hero-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-hero-green"
      >
        Skip to main content
      </a>

      <Header
        brandName={PROFILE.displayName}
        routeKey={routeKey}
        onNavigateSection={navigateToSection}
      />

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        {route.type === 'home' && <HomePage onNavigateSection={navigateToSection} />}

        {route.type === 'project' && activeProject && (
          <ProjectDetailPage
            project={activeProject}
            onBackToProjects={() => navigateToSection('projects')}
          />
        )}

        {(route.type === 'not-found' || (route.type === 'project' && !activeProject)) && (
          <NotFoundPage
            rawPath={route.type === 'project' ? `/projects/${route.slug}` : route.rawPath}
            onReturnHome={() => navigateTo('#/')}
          />
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
