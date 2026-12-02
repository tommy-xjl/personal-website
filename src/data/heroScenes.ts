export type HeroSceneId = 'physics' | 'engineering' | 'computation' | 'exploration'

export interface HeroScene {
  id: HeroSceneId
  label: string
  category: string
  caption: string
  alt: string
  /** Optional approved image asset URL/path; when omitted, renders the atmospheric Concept C dark-stage visual. */
  imageSrc?: string
}

export const HERO_SCENES: readonly HeroScene[] = [
  {
    id: 'physics',
    label: 'Physics',
    category: 'Physics & Discovery',
    caption: 'Quantum mechanics, probability distributions, and physical laws.',
    alt: 'Dark Concept C atmospheric scientific diagram of orbital contours, probability waves, and coordinate hairlines.',
  },
  {
    id: 'engineering',
    label: 'Engineering',
    category: 'Robotics & Engineering',
    caption: 'Robotics kinematics, feedback control, and physical prototypes.',
    alt: 'Dark Concept C technical diagram of a planar robotic linkage, reach envelope, and end-effector trajectory arc.',
  },
  {
    id: 'computation',
    label: 'Computation',
    category: 'Computational Physics & Physical AI',
    caption: 'Numerical PDEs, vector fields, and physics-informed surrogate models.',
    alt: 'Dark Concept C computational physics diagram of streamlines curving smoothly around an aerodynamic profile.',
  },
  {
    id: 'exploration',
    label: 'Exploration',
    category: 'Personal & Outdoor Exploration',
    caption: 'Alpine terrain, endurance, and curiosity beyond the lab.',
    alt: 'Dark Concept C atmospheric topographic contour lines inspired by coastal mountain ridges.',
  },
]
