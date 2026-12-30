import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Project } from '../data/projects'
import { ProjectMedia } from '../visuals/ProjectMedia'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { TechStack } from './TechStack'

export const projectAnchor = (slug: string) => `project-${slug}`

/** Cards name the product once. The case study lists each Supabase service. */
const mainStack = (stack: string[]) =>
  stack.filter((name) => !name.startsWith('Supabase ')).slice(0, 7)

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article id={projectAnchor(project.slug)} tabIndex={-1} className="scroll-mt-24">
      <Reveal>
        <ProjectMedia project={project} />
      </Reveal>
      <Reveal className="mt-8 grid gap-x-12 gap-y-5 xl:grid-cols-[1fr_1.2fr]">
        <div>
          <h3 className="text-heading">{project.name}</h3>
          <p className="text-muted mt-2">
            {project.context}. {project.ownership}.
          </p>
          {project.status && <p className="mt-1 font-medium">{project.status}</p>}
        </div>
        <div>
          <p className="text-lg">{project.summary}</p>
          <TechStack names={mainStack(project.stack)} className="mt-5" />
          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link
              to={`/projects/${project.slug}`}
              viewTransition
              className="link group inline-flex items-center gap-2 py-1 font-semibold"
            >
              Read the {project.name} case study
              <ArrowRight
                size={17}
                aria-hidden
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>
            {project.links.map((link) => (
              <ExternalLink key={link.href} href={link.href}>
                {link.label}
              </ExternalLink>
            ))}
          </p>
        </div>
      </Reveal>
    </article>
  )
}
