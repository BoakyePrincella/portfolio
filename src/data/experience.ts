export interface Role {
  title: string
  organization: string
  /** Path to a logo in public/logos. */
  logo: string
  period: string
  current?: boolean
  summary?: string
  points: string[]
  /** Slugs from projects.ts */
  projects: string[]
  photo?: { src: string; alt: string; caption: string; width: number; height: number }
}

export const experience: Role[] = [
  {
    title: 'Software Engineer',
    organization: 'AgroCrown West Africa Company Ltd.',
    logo: '/logos/agrocrown.webp',
    period: 'October 2026 – Present',
    current: true,
    summary: 'A new appointment after completing my National Service.',
    points: [
      'Develop and maintain software systems, and build features for operational and business applications.',
      'Work across application architecture, databases, APIs and frontend integration.',
      'Planned, designed, built, tested and deployed the AgroCrown Reporting System independently.',
      'Support software delivery and troubleshooting.',
    ],
    projects: ['reporting-system'],
  },
  {
    title: 'Software Developer, National Service',
    organization: 'AgroCrown Ltd.',
    logo: '/logos/agrocrown.webp',
    period: 'December 2025 – August 2026',
    points: [
      'Developed the Security Post Management System, now used by security personnel.',
      'Contributed to manufacturing and operational software, including the Kija Manufacturing System.',
      'Worked with internal stakeholders to turn operational needs into software non-technical staff can use.',
    ],
    projects: ['spms', 'kija'],
    photo: {
      src: '/presenting.jpg',
      alt: 'Princella standing at a large display, pointing to a form in a software system',
      caption:
        'Presenting a manufacturing system at work, May 2026. Screen blurred for confidentiality.',
      width: 1600,
      height: 1067,
    },
  },
  {
    title: 'IT & Software Intern',
    organization: 'Electricity Company of Ghana (ECG)',
    logo: '/logos/ecg.webp',
    period: 'October – November 2023',
    points: [
      'Provided technical support and hardware troubleshooting for staff.',
      'Collaborated with senior engineers on software for managing employee health records.',
      'Gained exposure to networking and system integration.',
    ],
    projects: [],
  },
]
