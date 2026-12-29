export const profile = {
  name: 'Princella Boakye',
  title: 'Software Engineer',
  focus: ['Backend development', 'Full-stack engineering', 'Cloud\u00a0&\u00a0DevOps'],
  location: 'Ghana',
  intro:
    'I build practical, reliable software systems. Most of my work is on the backend and across the full stack: APIs, database-driven applications and production systems. I’m also growing my skills in cloud infrastructure and DevOps.',
  email: 'princellaboakye2003@gmail.com',
  github: 'https://github.com/BoakyePrincella',
  linkedin: 'https://www.linkedin.com/in/princella-boakye-ba0231265/',
} as const

/** `available` is decided at build time by whether the file is in `public/`. */
export const cv = {
  available: __HAS_CV__,
  href: '/Princella_Boakye_CV.pdf',
  fileName: 'Princella_Boakye_CV.pdf',
  requestHref: `mailto:${profile.email}?subject=${encodeURIComponent('CV request')}`,
} as const

export const portrait = {
  available: __HAS_PORTRAIT__,
  src: '/portrait.jpg',
} as const
