export interface SkillGroup {
  name: string
  skills: string[]
}

export interface SkillTier {
  id: 'practical' | 'working' | 'developing'
  name: string
  description: string
  groups: SkillGroup[]
}

export const skillTiers: SkillTier[] = [
  {
    id: 'practical',
    name: 'Practical development experience',
    description: 'What I have used to build the projects on this site.',
    groups: [
      {
        name: 'Backend',
        skills: [
          'PHP',
          'Laravel',
          'Python',
          'Flask',
          'REST API development',
          'Authentication and authorization',
          'Backend application logic',
        ],
      },
      {
        name: 'Databases',
        skills: ['MySQL', 'PostgreSQL', 'Supabase', 'SQL', 'Relational database design'],
      },
      {
        name: 'Frontend',
        skills: [
          'JavaScript',
          'TypeScript',
          'React',
          'Vue.js',
          'TanStack',
          'HTML',
          'CSS',
          'Tailwind CSS',
        ],
      },
    ],
  },
  {
    id: 'working',
    name: 'Working knowledge',
    description: 'Tools around the code that I use to run, test and ship it.',
    groups: [
      {
        name: 'Infrastructure and tools',
        skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Ubuntu', 'Postman', 'CI/CD fundamentals'],
      },
    ],
  },
  {
    id: 'developing',
    name: 'Currently developing',
    description: 'Where I am studying and practising now. Not yet professional expertise.',
    groups: [
      {
        name: 'Cloud and DevOps',
        skills: [
          'AWS, through hands-on practice',
          'Cloud infrastructure fundamentals',
          'Containerization',
          'Linux administration',
          'Deployment workflows',
          'CI/CD concepts',
        ],
      },
    ],
  },
]
