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
