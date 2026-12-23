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
  role: string
  organization: string
  location: string
  summary: string
  problem: string
  approach: readonly string[]
  outcomes: readonly string[]
  highlights: readonly string[]
  technologies: readonly string[]
  caveat?: string
  links?: readonly ProjectLink[]
}

/**
 * Publicly shareable, verified portfolio projects derived from docs/profile.md.
 * Adding an entry to this array automatically renders a new ProjectCard and route.
 */
export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'frc-competition-robot',
    slug: 'frc-competition-robot',
    title: 'FRC Competition Robot Control & Autonomous Vision',
    category: 'Robotics & Autonomy',
    period: 'Sep 2022 – Jun 2024',
    status: 'Competition System',
    role: 'Programmer & Outreach Member',
    organization: 'FIRST Robotics Competition (FRC) Team 5449',
    location: 'Beijing, China',
    summary:
      'Java-based drivetrain control, concurrent mechanism logic, and vision-assisted autonomous routines developed for FIRST Robotics Competition Team 5449.',
    problem:
      'Competition autonomous routines required reliable motion control and accurate target positioning while coordinating physical drivetrain, gimbal, and sensing subsystems under hardware constraints.',
    approach: [
      'Developed Java-based drivetrain control code, including PID-based motion and position control.',
      'Investigated and debugged concurrent robot-control flows across drivetrain and gimbal mechanisms during hardware testing.',
      'Integrated computer-vision target recognition directly into autonomous routines in collaboration with mechanical, electrical, and programming subteams.',
    ],
    outcomes: [
      'Reduced robot localization and target-positioning time by approximately 20% through software and control adjustments.',
      'Team received 2nd Prize and the Autonomous Award at the 2023 FRC China Playoffs (Team Awards).',
    ],
    highlights: [
      'Implemented PID-based motion/position control and concurrent control flows across drivetrain and gimbal mechanisms.',
      'Integrated computer-vision target recognition into autonomous routines, reducing localization and target-positioning time by approximately 20%.',
      'Team earned 2nd Prize and the Autonomous Award at the 2023 FRC China Playoffs.',
    ],
    technologies: ['Java', 'PID Control', 'Computer Vision', 'Autonomous Robotics'],
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
