import { Hero } from './components/hero/Hero'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { ProjectsSection } from './components/projects/ProjectsSection'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { EducationSection } from './components/sections/EducationSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { ResumeSection } from './components/sections/ResumeSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { PROFILE } from './data/profile'

function App() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-hero-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-hero-green"
      >
        Skip to main content
      </a>

      <Header brandName={PROFILE.displayName} />

      <main id="main-content">
        <Hero />
        <ProjectsSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
