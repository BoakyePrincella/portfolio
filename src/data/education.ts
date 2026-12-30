export interface School {
  name: string
  award: string
  result?: string
  period: string
  /** Path to a logo in public/logos. Without one, a simple icon is shown. */
  logo?: string
  level: 'university' | 'secondary'
}

export const schools: School[] = [
  {
    name: 'Kwame Nkrumah University of Science and Technology (KNUST)',
    award: 'BSc Computer Engineering',
    result: 'First Class Honours, CWA 73.45',
    period: 'August 2025',
    logo: '/logos/knust.webp',
    level: 'university',
  },
  {
    name: 'St. Louis Senior High School, Kumasi',
    award: 'WASSCE, General Science',
    period: '2018 – 2021',
    logo: '/logos/st-louis.webp',
    level: 'secondary',
  },
]

export const development: { name: string; detail: string }[] = [
  { name: 'ALX Software Engineering Programme', detail: '2023 – 2024' },
  { name: 'Introduction to Java Programming, Oracle Academy', detail: '2024' },
  { name: 'AWS and cloud engineering', detail: 'Learning now' },
  { name: 'Docker, Linux, backend engineering and DevOps', detail: 'Ongoing' },
]
