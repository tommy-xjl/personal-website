export interface PublicLinks {
  github: string
  linkedin: string
}

export interface ProfileData {
  fullName: string
  displayName: string
  firstName: string
  lastName: string
  heroEyebrow: string
  heroStatement: string
  degree: string
  institution: string
  expectedGraduation: string
  location: string
  publicLinks: PublicLinks
}

export interface AboutData {
  summary: string
  researchInterests: readonly string[]
  personalInterests: readonly string[]
}

export interface EducationEntry {
  id: string
  institution: string
  degree: string
  location: string
  expectedGraduation: string
  coursework: readonly string[]
}

export interface ExperienceEntry {
  id: string
  role: string
  organization: string
  location: string
  period: string
  maturityNote?: string
  highlights: readonly string[]
  caveat?: string
}

export interface SkillGroup {
  id: string
  category: string
  items: readonly string[]
}

export interface ResumeInfo {
  statusLabel: string
  note: string
  href?: string
}

export interface ContactInfo {
  note: string
  emailNote: string
  email?: string
  links: readonly { label: string; href: string }[]
}

/**
 * Canonical public identity and verified summary derived from docs/profile.md.
 */
export const PROFILE: ProfileData = {
  fullName: 'Jialiang Xie',
  displayName: 'Jialiang Xie',
  firstName: 'Jialiang',
  lastName: 'Xie.',
  heroEyebrow: 'COMPUTER SCIENCE & PHYSICS · UBC',
  heroStatement: 'Exploring the physical world through computation, physics, and engineering.',
  degree: 'B.Sc., Combined Major in Computer Science and Physics',
  institution: 'The University of British Columbia (UBC)',
  expectedGraduation: 'Expected May 2029',
  location: 'Vancouver, BC',
  publicLinks: {
    github: 'https://github.com/tommy-xjl',
    linkedin: 'https://linkedin.com/in/jialiang-xie-b3b8a0389',
  },
}

export const ABOUT_DATA: AboutData = {
  summary:
    'Computer Science and Physics undergraduate at the University of British Columbia. My background spans physics-informed machine learning and neural surrogate modeling during an Algorithm Engineering internship in Physical AI, competition and prototype robotics, and engineering tooling.',
  researchInterests: [
    'Robotics',
    'Computational Physics',
    'Quantum Mechanics',
    'Physical AI',
    'Engineering Research',
  ],
  personalInterests: ['Skiing', 'Soccer', 'Outdoor Exploration'],
}

export const EDUCATION_DATA: readonly EducationEntry[] = [
  {
    id: 'ubc-bsc-cs-physics',
    institution: 'The University of British Columbia (UBC)',
    degree: 'Bachelor of Science (B.Sc.), Combined Major in Computer Science and Physics',
    location: 'Vancouver, BC, Canada',
    expectedGraduation: 'Expected May 2029',
    coursework: [
      'Models of Computation (CPSC 121)',
      'Software Construction (CPSC 210)',
      'Computation, Programs and Programming (CPSC 110)',
      'Differential & Integral Calculus',
      'Multivariable Calculus',
      'Linear Algebra',
      'Intermediate Mechanics',
    ],
  },
]

export const EXPERIENCE_DATA: readonly ExperienceEntry[] = [
  {
    id: 'smartbooks-intern',
    role: 'Algorithm Engineering Intern — Agent & Physical AI Department',
    organization: 'Beijing Smartbooks Technology Co., Ltd.',
    location: 'Beijing, China',
    period: 'May 2026 – Aug 2026',
    maturityNote: 'Prototype / v1 Internship Work',
    highlights: [
      'Worked on condition-aware neural surrogate models (PnetSIREN) trained on 3,880+ FEA aerodynamic simulation cases for rapid 3D stress and displacement prediction.',
      'Designed adaptive weighted and asymmetric loss functions improving validation R² from negative baselines to >0.70 and critical high-stress region accuracy from 31% to 84%.',
      'Reproduced a 3D Geodesic CNN pipeline on MIT DeCoDE Lab BlendedNet data and explored a preliminary 2D Navier–Stokes / thermal PINN inverse workflow from sparse sensor measurements.',
    ],
    caveat:
      'Aerodynamic shape optimization results were not independently CFD-validated; other internship components remain early-stage prototypes.',
  },
  {
    id: 'frc-5449',
    role: 'Programmer & Outreach Member',
    organization: 'FIRST Robotics Competition (FRC) Team 5449',
    location: 'Beijing, China',
    period: 'Sep 2022 – Jun 2024',
    highlights: [
      'Developed Java drivetrain control (including PID motion/position control), concurrent control flows, and vision-assisted autonomous routines.',
      'Reduced robot localization and target-positioning time by approximately 20% through software and control refinements.',
      'Team earned 2nd Prize and the Autonomous Award at the 2023 FRC China Playoffs.',
    ],
  },
  {
    id: 'rdfz-aerospace',
    role: 'President & Space-Tech Lab Lead',
    organization: 'Aerospace Club — RDFZ',
    location: 'Beijing, China',
    period: 'Sep 2022 – Jun 2024',
    highlights: [
      'Directed a 17-member executive board overseeing 190+ club members and helped establish an on-campus space-tech prototyping laboratory.',
      'Led a multidisciplinary student engineering squad designing and prototyping a Mars UAV vehicle.',
    ],
  },
  {
    id: 'rdfz-ta',
    role: 'Teaching Assistant & Curriculum Developer',
    organization: 'Future Space Science & Technology Course — RDFZ',
    location: 'Beijing, China',
    period: 'Feb 2024 – Jun 2024',
    highlights: [
      'Authored a 150-slide aerospace engineering curriculum and delivered 10+ hours of instruction on orbital mechanics and spacecraft subsystems to 13 students.',
      'Supervised laboratory sessions covering cleanroom procedures, CAD structural modeling, and flight-control software programming.',
    ],
  },
]

export const SKILLS_DATA: readonly SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    items: ['Python', 'C++', 'C', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'HTML5/CSS3', 'Bash'],
  },
  {
    id: 'scientific-ml',
    category: 'Scientific Computing & Physical AI',
    items: [
      'PyTorch',
      'NumPy',
      'SciPy',
      'Pandas',
      'Matplotlib',
      'PINNs',
      'SIREN',
      'Geodesic CNNs',
      'Numerical Methods',
      'Optimization',
      'FEA Workflows',
      'OpenVSP',
    ],
  },
  {
    id: 'robotics',
    category: 'Robotics & Autonomy',
    items: [
      'ROS (introductory)',
      'PID Control',
      'Computer Vision',
      'Sensor-Based Control',
      'Autonomous Robotics',
    ],
  },
  {
    id: 'systems-tooling',
    category: 'Systems, Visualization & Tooling',
    items: ['Linux/Unix', 'Git', 'Docker', 'CMake', 'WebGL', 'React', 'TypeScript', 'SQLite', 'LaTeX'],
  },
]

export const RESUME_DATA: ResumeInfo = {
  statusLabel: 'Public PDF pending confirmation',
  note: 'A public-safe resume PDF will be linked here once finalized and approved for publication. Original files in private reference directories are never published.',
}

export const CONTACT_DATA: ContactInfo = {
  note: 'Open to undergraduate research opportunities, engineering internships, and technical collaborations.',
  emailNote: 'A direct public email address will be added here once confirmed.',
  links: [
    { label: 'GitHub', href: PROFILE.publicLinks.github },
    { label: 'LinkedIn', href: PROFILE.publicLinks.linkedin },
  ],
}
