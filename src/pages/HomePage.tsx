import { Hero } from '../components/hero/Hero'
import { ProjectsSection } from '../components/projects/ProjectsSection'
import { AboutSection } from '../components/sections/AboutSection'
import { ContactSection } from '../components/sections/ContactSection'
import { EducationSection } from '../components/sections/EducationSection'
import { ExperienceSection } from '../components/sections/ExperienceSection'
import { ResumeSection } from '../components/sections/ResumeSection'
import { SkillsSection } from '../components/sections/SkillsSection'
import type { HomeSectionId } from '../router/hashRouter'

export interface HomePageProps {
  onNavigateSection: (sectionId: HomeSectionId) => void
}

export function HomePage({ onNavigateSection }: HomePageProps) {
  return (
    <>
      <Hero onExploreProjects={() => onNavigateSection('projects')} />
      <ProjectsSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <SkillsSection />
      <ResumeSection />
      <ContactSection />
    </>
  )
}
