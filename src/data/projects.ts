export type VisualId =
  'case-flow' | 'request-path' | 'gate-pass' | 'batch-record' | 'transit' | 'nearby'

export interface Screenshot {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
}

export interface Project {
  slug: string
  /** Other names the terminal accepts for this project. */
  aliases: string[]
  name: string
  summary: string
  featured: boolean
  /** Who the work was done with or for. */
  context: string
  ownership: string
  status?: string
  role: string
  problem: string
  contributions: string[]
  features: string[]
  considerations: { title: string; body: string }[]
  stack: string[]
  visual?: VisualId
  links: { label: string; href: string }[]
  /** Add files to public/projects/ and list them here. See README. */
  screenshots: Screenshot[]
  /** Shown when source or screens cannot be shared. */
  sharingNote?: string
}

const internalNote =
  'This is an internal company system. Only its entry page is shown here. Its source code and the screens behind sign-in are not public.'

export const projects: Project[] = [
  {
    slug: 'reporting-system',
    aliases: ['reporting', 'agrocrown-reporting-system', 'agrocrown'],
    name: 'AgroCrown Reporting System',
    summary:
      'A central place for employees to raise workplace concerns, anonymously or in confidence, and for each one to be followed through to an outcome.',
    featured: true,
    context: 'Organizational project, AgroCrown',
    ownership: 'Built independently',
    status: 'Deployed to production in December 2026. Organizational rollout is pending.',
    role: 'I planned, designed, developed, tested and deployed the system on my own.',
    problem:
      'Concerns about food, accommodation, facilities, safety or staff conduct need somewhere to go. People have to be able to speak up without exposing themselves, and the organization needs one place to manage each case and record what was done about it.',
    contributions: [
      'Planned the system and designed its workflows, from submission to outcome.',
      'Built the React and TypeScript frontend and the Supabase and PostgreSQL backend.',
      'Implemented role-based access and database-level security policies for restricted cases.',
      'Wrote tests with Vitest, set up GitHub Actions and deployed the system to production.',
    ],
    features: [
      'Anonymous submissions, and submissions with a confidential identity',
      'Categories covering food, cleaning, laundry, staff conduct, workplace safety, facilities and maintenance, and general feedback',
      'Centralized report management and case tracking',
      'Recorded actions and outcomes',
      'Role-based access with restricted case handling',
    ],
    considerations: [
      {
        title: 'Not every reviewer sees everything',
        body: 'Restricted cases open only to people holding an additional permission called Authorized reviewer. Seeing a confidential identity is a further, separate authorization. Being a reviewer does not grant either one.',
      },
      {
        title: 'Rules enforced at the database',
        body: 'Hiding a button is not access control. Access rules are backed by database security policies and backend authorization, so they do not depend on the interface behaving.',
      },
      {
        title: 'Cases, not messages',
        body: 'A report is only useful if someone acts on it. Submissions become structured cases with tracked actions and a recorded outcome.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Supabase Authentication',
      'Supabase Storage',
      'Supabase Realtime',
      'Supabase Edge Functions',
      'Vitest',
      'GitHub Actions',
    ],
    visual: 'case-flow',
    links: [],
    screenshots: [
      {
        src: '/projects/reporting-system.webp',
        alt: 'Welcome page of the AgroCrown Reporting System, with buttons to submit or track a report',
        caption: 'The welcome page. The QR code is blurred.',
        width: 1506,
        height: 640,
      },
    ],
    sharingNote: internalNote,
  },
  {
    slug: 'astrapos',
    aliases: ['astra', 'pos'],
    name: 'AstraPOS',
    summary: 'A business management and point-of-sale platform for retail and pharmacy operations.',
    featured: true,
    context: 'Business platform',
    ownership: 'Backend and integration',
    status: 'Live at astrapos.app.',
    role: 'I developed the backend and connected it to the frontend. I also contributed interface and implementation improvements, but did not build the whole frontend.',
    problem:
      'A shop or pharmacy runs on connected records. A sale changes stock, belongs to a customer and has to show up in reports. The platform keeps those records in one system so they stay in step.',
    contributions: [
      'Developed the Laravel backend, including its APIs, authentication and business logic.',
      'Worked on the MySQL database structures behind the application.',
      'Integrated backend functionality with the React frontend.',
      'Improved selected interface components and implementation details.',
      'Worked through deployment and hosting issues, including environment configuration.',
    ],
    features: [
      'Sales and transactions',
      'Inventory and stock monitoring',
      'Customer records',
      'Business reporting',
    ],
    considerations: [
      {
        title: 'Business rules live in the backend',
        body: 'The backend holds the application logic and the frontend talks to it through APIs, so the rules around a sale are applied in one place.',
      },
      {
        title: 'A contract between two codebases',
        body: 'Much of the work was in the join: agreeing what each endpoint accepts and returns, then making the interface and the API behave as one product.',
      },
      {
        title: 'Getting it running somewhere else',
        body: 'Deployment brought its own problems, from environment variables to server and database configuration. Troubleshooting those was part of the job.',
      },
    ],
    stack: ['Laravel', 'PHP', 'React', 'TanStack', 'MySQL', 'Docker', 'Git'],
    visual: 'request-path',
    links: [{ label: 'Visit astrapos.app', href: 'https://astrapos.app' }],
    screenshots: [
      {
        src: '/projects/astrapos.webp',
        alt: 'The AstraPOS website, with its sales dashboard shown on a laptop and a phone',
        caption: 'The live AstraPOS website, December 2026.',
        width: 1700,
        height: 902,
      },
    ],
  },
  {
    slug: 'spms',
    aliases: ['security-post', 'security-post-management-system', 'security'],
    name: 'Security Post Management System',
    summary:
      'Digital records for a security post: visitors, vehicles, drivers and waybills, with QR code scanning.',
    featured: true,
    context: 'Organizational project, AgroCrown',
    ownership: 'Developed during National Service',
    status: 'Deployed and used by security personnel.',
    role: 'I developed the system during my National Service at AgroCrown.',
    problem:
      'A security post has to know who and what came through the gate. Visitors, vehicles, drivers and waybills all need recording, and those records need to be easy to find and manage afterwards.',
    contributions: [
      'Developed backend functionality for recording, tracking and reporting security post activity.',
      'Worked on visitor, vehicle and driver records, waybill management and QR scanning workflows.',
      'Contributed to alerts and the database structures behind them.',
    ],
    features: [
      'Visitor records',
      'Vehicle and driver records',
      'Waybill management',
      'QR code scanning',
      'Alerts and operational record management',
    ],
    considerations: [
      {
        title: 'Designed for the gate',
        body: 'The people using this are doing a security job, not a data entry job. Usability came first: clear steps, and scanning where it saves typing.',
      },
      {
        title: 'Records that relate to each other',
        body: 'A vehicle arrives with a driver, and often a waybill. Modelling those as related records is what makes them useful later.',
      },
    ],
    stack: ['React', 'Laravel', 'PHP', 'PostgreSQL'],
    visual: 'gate-pass',
    links: [],
    screenshots: [
      {
        src: '/projects/spms.webp',
        alt: 'Sign-in page of the Security Post Management System',
        caption: 'The sign-in page used by security personnel.',
        width: 1300,
        height: 795,
      },
    ],
    sharingNote: internalNote,
  },
  {
    slug: 'kija',
    aliases: ['kija-manufacturing-system', 'manufacturing'],
    name: 'Kija Manufacturing System',
    summary:
      'Production tracking, batch records and quality control, designed for people on a factory floor.',
    featured: true,
    context: 'Organizational project, AgroCrown',
    ownership: 'Contributor, during National Service',
    role: 'I contributed to the system’s workflows during my National Service at AgroCrown.',
    problem:
      'Manufacturing depends on knowing what was produced, in which batch, and whether it passed quality control. The system supports those workflows in software that factory personnel can use without technical training.',
    contributions: [
      'Contributed to workflows for production tracking, batch records and quality control.',
      'Helped shape the system around the needs of non-technical factory users.',
    ],
    features: [
      'Production tracking',
      'Batch records',
      'Quality control',
      'Manufacturing workflow management',
    ],
    considerations: [
      {
        title: 'Software for non-technical users',
        body: 'Factory personnel should not have to learn how the system thinks. Its workflows need to follow the work, use familiar terms and make the next step obvious.',
      },
      {
        title: 'Accuracy at the point of entry',
        body: 'A batch record is only worth keeping if it is right. That puts the emphasis on data integrity while the work is happening, not on corrections later.',
      },
    ],
    stack: ['React', 'Laravel', 'PHP', 'PostgreSQL'],
    visual: 'batch-record',
    links: [],
    screenshots: [
      {
        src: '/projects/kija.webp',
        alt: 'Start page of the Kija Manufacturing System',
        caption: 'The start page of the Kija Manufacturing System.',
        width: 1662,
        height: 707,
      },
    ],
    sharingNote: internalNote,
  },
  {
    slug: 'medifind',
    aliases: ['medi-find'],
    name: 'MediFind',
    summary: 'Search for health and beauty products and find nearby shops that stock them.',
    featured: false,
    context: 'Personal project',
    ownership: 'Built independently',
    role: 'I designed and developed the application, both the Laravel API and the React frontend.',
    problem:
      'Knowing a product exists is not the same as knowing where to buy it. MediFind connects product search to the shops that stock each item, and to where those shops are.',
    contributions: [
      'Designed the data model linking products, categories, shops and shop inventory.',
      'Built the Laravel API, with separate routes for the public, shop owners and administrators.',
      'Built the React and TypeScript frontend, including map-based location.',
    ],
    features: [
      'Product search and filtering',
      'Nearby shops, ordered by distance',
      'Shop profiles and inventory management for shop owners',
      'Orders and delivery',
      'Administration of products, categories and shops',
    ],
    considerations: [
      {
        title: 'Distance in the query',
        body: 'The API works out distance in SQL. It first narrows to a simple latitude and longitude box, then runs the more expensive great-circle calculation on what is left.',
      },
      {
        title: 'Three audiences, one API',
        body: 'Shoppers, shop owners and administrators need different things. Role middleware keeps their routes separate.',
      },
    ],
    stack: ['Laravel', 'PHP', 'React', 'TypeScript', 'Docker', 'Git', 'GitHub'],
    visual: 'nearby',
    links: [
      { label: 'Backend on GitHub', href: 'https://github.com/BoakyePrincella/MediFind' },
      { label: 'Frontend on GitHub', href: 'https://github.com/BoakyePrincella/MediFind_Frontend' },
    ],
    screenshots: [],
  },
  {
    slug: 'transit-analysis',
    aliases: ['transit', 'ai-transit', 'ai-transit-analysis-system'],
    name: 'AI Transit Analysis System',
    summary: 'Ask questions of transportation data in plain language and get analysis back.',
    featured: false,
    context: 'Final-year project, KNUST',
    ownership: 'University project',
    role: 'I worked on data ingestion, the natural-language interface and reporting for my final-year project.',
    problem:
      'Transportation information comes in many forms, some structured and some not. Bringing it together and making sense of it usually takes technical skill. This project explored whether generative AI could make that analysis easier to reach.',
    contributions: [
      'Designed workflows for ingesting and aggregating data.',
      'Developed a natural-language interface for querying the data.',
      'Built reporting and analytical functionality.',
    ],
    features: [
      'Aggregation of structured and unstructured data',
      'Data ingestion and preprocessing',
      'Natural-language querying',
      'Dynamic reporting and analytics',
    ],
    considerations: [
      {
        title: 'Preparation before prompting',
        body: 'A language model can only work with what it is given. Ingestion and preprocessing had to come before any useful question could be answered.',
      },
      {
        title: 'An academic project',
        body: 'This was university research and development. It has not been deployed operationally, and I make no claims about prediction accuracy.',
      },
    ],
    stack: ['Vue.js', 'Laravel', 'PHP'],
    visual: 'transit',
    links: [],
    screenshots: [],
  },
  {
    slug: 'medforecast',
    aliases: ['med-forecast'],
    name: 'MedForecast',
    summary:
      'A Flask web application that uses a trained model to suggest possible health conditions from symptoms.',
    featured: false,
    context: 'Group project, KNUST',
    ownership: 'Team contributor',
    role: 'I was part of a Computer Engineering group at KNUST. I worked on the backend and database, and helped test and debug the application.',
    problem:
      'A headache can mean very little or something serious. MedForecast asks about a person’s symptoms and suggests what might be behind them, with a short explanation of the condition.',
    contributions: [
      'Contributed to backend development in Flask.',
      'Worked on the PostgreSQL database, hosted on Supabase.',
      'Took part in testing and debugging.',
    ],
    features: [
      'Symptom form with a model-based suggestion',
      'User accounts and a history of past results',
      'Short explanations of health conditions',
      'Admin panel',
    ],
    considerations: [
      {
        title: 'A student project, not medical advice',
        body: 'The model was trained on existing datasets for a university project. I make no claims about its accuracy, and it was not deployed as a health service.',
      },
      {
        title: 'Working in a large group',
        body: 'Twelve of us are credited on this project, so no single part of it is mine alone.',
      },
    ],
    stack: ['Python', 'Flask', 'PostgreSQL', 'Supabase', 'JavaScript'],
    links: [
      { label: 'MedForecast on GitHub', href: 'https://github.com/BoakyePrincella/MedForecast' },
    ],
    screenshots: [],
  },
  {
    slug: 'trackit',
    aliases: ['track-it'],
    name: 'TrackIt',
    summary: 'A time and task management application with a built-in timer.',
    featured: false,
    context: 'Final project, ALX Software Engineering',
    ownership: 'Built with a collaborator',
    role: 'TrackIt was my ALX final project, built with a collaborator who wrote much of the code. I worked on the dashboard and user views, and merged our work into the main branch.',
    problem: 'TrackIt puts tasks and the time spent on them in one place.',
    contributions: [
      'Worked on the dashboard and the Flask user views.',
      'Managed the repository and merged feature branches through pull requests.',
    ],
    features: [
      'Task management',
      'Timer and timer history',
      'Dashboard with a task status chart',
      'User accounts',
    ],
    considerations: [
      {
        title: 'Collaborative development',
        body: 'Features were developed on a separate branch and merged through pull requests, which kept the main branch as our shared version.',
      },
    ],
    stack: ['Python', 'Flask', 'JavaScript', 'PostgreSQL'],
    links: [{ label: 'TrackIt on GitHub', href: 'https://github.com/BoakyePrincella/TrackIt' }],
    screenshots: [],
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
export const otherProjects = projects.filter((project) => !project.featured)

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
