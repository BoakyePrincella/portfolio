import { development, schools } from '../data/education'
import { experience } from '../data/experience'
import { cv, profile } from '../data/profile'
import { projects, type Project } from '../data/projects'
import { skillTiers } from '../data/skills'

export type Block =
  | { kind: 'text'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'error'; text: string }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'rows'; rows: { term: string; detail: string; run?: string }[] }
  | { kind: 'link'; label: string; href: string }

export type Effect =
  | { type: 'clear' }
  | { type: 'open'; href: string }
  | { type: 'download'; href: string; fileName: string }

export interface Result {
  blocks: Block[]
  effect?: Effect
}

interface Command {
  description: string
  run: (argument: string) => Result
}

const text = (value: string): Block => ({ kind: 'text', text: value })
const heading = (value: string): Block => ({ kind: 'heading', text: value })

/** "Reporting System", "reporting-system" and "reportingsystem" all mean the same thing. */
const squash = (value: string) => value.toLowerCase().replace(/[\s_-]+/g, '')

function matchProject(argument: string): Project | undefined {
  const wanted = squash(argument)
  return projects.find((project) =>
    [project.slug, project.name, ...project.aliases].some((name) => squash(name) === wanted),
  )
}

function listProjects(): Result {
  return {
    blocks: [
      {
        kind: 'rows',
        rows: projects.map((project) => ({
          term: project.slug,
          detail: project.summary,
          run: `projects ${project.slug}`,
        })),
      },
      text('Type "projects <name>" to read more, for example: projects astrapos'),
    ],
  }
}

function showProject(project: Project): Result {
  const facts = [
    { term: 'context', detail: project.context },
    { term: 'ownership', detail: project.ownership },
    ...(project.status ? [{ term: 'status', detail: project.status }] : []),
    ...(project.stack.length ? [{ term: 'stack', detail: project.stack.join(', ') }] : []),
  ]
  return {
    blocks: [
      heading(project.name),
      text(project.summary),
      { kind: 'rows', rows: facts },
      heading('What I did'),
      { kind: 'bullets', items: project.contributions },
      heading('Features'),
      { kind: 'bullets', items: project.features },
      { kind: 'link', label: 'Read the full case study', href: `/projects/${project.slug}` },
      ...project.links.map((link): Block => ({ kind: 'link', ...link })),
    ],
  }
}

function openLink(site: string, href: string): Result {
  return {
    blocks: [
      text(`Opening ${site} in a new tab. If nothing happened, use this link:`),
      { kind: 'link', label: href, href },
    ],
    effect: { type: 'open', href },
  }
}

export const commands: Record<string, Command> = {
  help: {
    description: 'List the available commands',
    run: () => ({
      blocks: [
        {
          kind: 'rows',
          rows: Object.entries(commands).map(([name, command]) => ({
            term: name,
            detail: command.description,
            run: name,
          })),
        },
        text('Tab completes a command. Up and down arrows step through your history.'),
      ],
    }),
  },
  about: {
    description: 'A short introduction',
    run: () => ({
      blocks: [
        heading(`${profile.name}, ${profile.title}, ${profile.location}`),
        text(profile.intro),
      ],
    }),
  },
  skills: {
    description: 'Technical skills, grouped by experience',
    run: () => ({
      blocks: skillTiers.flatMap((tier): Block[] => [
        heading(tier.name),
        {
          kind: 'rows',
          rows: tier.groups.map((group) => ({ term: group.name, detail: group.skills.join(', ') })),
        },
      ]),
    }),
  },
  projects: {
    description: 'List projects, or read one with "projects <name>"',
    run: (argument) => {
      if (!argument) return listProjects()
      const project = matchProject(argument)
      if (project) return showProject(project)
      return {
        blocks: [
          { kind: 'error', text: `No project called "${argument}".` },
          text(`Try one of these: ${projects.map((item) => item.slug).join(', ')}`),
        ],
      }
    },
  },
  experience: {
    description: 'Work history',
    run: () => ({
      blocks: experience.flatMap((role): Block[] => [
        heading(`${role.title}, ${role.organization}`),
        text(role.period),
        { kind: 'bullets', items: role.points },
      ]),
    }),
  },
  education: {
    description: 'Schools and professional development',
    run: () => ({
      blocks: [
        ...schools.flatMap((school): Block[] => [
          heading(school.award),
          text([school.name, school.result, school.period].filter(Boolean).join('. ')),
        ]),
        heading('Professional development'),
        {
          kind: 'rows',
          rows: development.map((item) => ({ term: item.detail, detail: item.name })),
        },
      ],
    }),
  },
  github: {
    description: 'Open my GitHub profile',
    run: () => openLink('GitHub', profile.github),
  },
  linkedin: {
    description: 'Open my LinkedIn profile',
    run: () => openLink('LinkedIn', profile.linkedin),
  },
  resume: {
    description: 'Download my CV',
    run: () =>
      cv.available
        ? {
            blocks: [
              text('Downloading my CV. If nothing happened, use this link:'),
              { kind: 'link', label: cv.fileName, href: cv.href },
            ],
            effect: { type: 'download', href: cv.href, fileName: cv.fileName },
          }
        : {
            blocks: [
              text('I share my CV on request. Email me and I will send it to you:'),
              { kind: 'link', label: 'Request my CV', href: cv.requestHref },
            ],
          },
  },
  contact: {
    description: 'How to reach me',
    run: () => ({
      blocks: [
        { kind: 'link', label: profile.email, href: `mailto:${profile.email}` },
        { kind: 'link', label: profile.linkedin, href: profile.linkedin },
        { kind: 'link', label: profile.github, href: profile.github },
        text(`Based in ${profile.location}.`),
      ],
    }),
  },
  clear: {
    description: 'Clear the terminal',
    run: () => ({ blocks: [], effect: { type: 'clear' } }),
  },
}

const commandNames = Object.keys(commands)

/** Edit distance, used only to suggest a command after a typo. */
function distance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i++) {
    const current = [i]
    for (let j = 1; j <= b.length; j++) {
      const substitution = (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1)
      current.push(Math.min(substitution, (previous[j] ?? 0) + 1, (current[j - 1] ?? 0) + 1))
    }
    previous = current
  }
  return previous[b.length] ?? 0
}

function closestCommand(name: string): string | undefined {
  return commandNames
    .map((candidate) => ({ candidate, score: distance(name, candidate) }))
    .filter(({ score }) => score <= 2)
    .sort((a, b) => a.score - b.score)[0]?.candidate
}

export function runCommand(input: string): Result {
  const [name = '', ...rest] = input.trim().split(/\s+/)
  const key = name.toLowerCase()
  if (!key) return { blocks: [] }

  if (Object.hasOwn(commands, key)) return commands[key]!.run(rest.join(' '))

  const suggestion = closestCommand(key)
  return {
    blocks: [
      { kind: 'error', text: `"${name}" is not a command here.` },
      text(
        suggestion
          ? `Did you mean "${suggestion}"? Type "help" to see everything.`
          : 'Type "help" to see what is available.',
      ),
    ],
  }
}

/** Returns the completed input, or undefined when there is nothing left to complete. */
export function completeInput(input: string): string | undefined {
  const typed = input.trimStart().toLowerCase().replace(/\s+/g, ' ')
  if (!typed) return undefined
  const candidates = [...commandNames, ...projects.map((project) => `projects ${project.slug}`)]
  const match = candidates.find((candidate) => candidate.startsWith(typed))
  return match && match !== typed ? match : undefined
}
