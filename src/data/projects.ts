export interface ProjectLink {
  label: string
  href: string
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  category: string
  period: string
  status: string
  summary: string
  highlights: readonly string[]
  technologies: readonly string[]
  caveat?: string
  links?: readonly ProjectLink[]
}

/**
 * Publicly shareable, verified portfolio projects derived from docs/profile.md.
 * Adding an entry to this array automatically renders a new ProjectCard.
 */
export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'frc-competition-robot',
    slug: 'frc-competition-robot',
    title: 'FRC Competition Robot Control & Autonomous Vision',
    category: 'Robotics & Autonomy',
    period: 'Sep 2022 – Jun 2024',
    status: 'Competition System',
    summary:
      'Java-based drivetrain control, concurrent mechanism logic, and vision-assisted autonomous routines developed for FIRST Robotics Competition Team 5449.',
    highlights: [
      'Implemented PID-based motion/position control and concurrent control flows across drivetrain and gimbal mechanisms.',
      'Integrated computer-vision target recognition into autonomous routines, reducing localization and target-positioning time by approximately 20%.',
      'Team earned 2nd Prize and the Autonomous Award at the 2023 FRC China Playoffs.',
    ],
    technologies: ['Java', 'PID Control', 'Computer Vision', 'Autonomous Robotics'],
  },
]
