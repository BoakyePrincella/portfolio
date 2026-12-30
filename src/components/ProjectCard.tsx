import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Project } from '../data/projects'
import { ProjectCover } from '../visuals/ProjectCover'
import { TechStack } from './TechStack'

/** Cards name the product once. The case study lists each Supabase service. */
const mainStack = (stack: string[]) =>
  stack.filter((name) => !name.startsWith('Supabase ')).slice(0, 5)

/** The whole card opens the case study. Links to live sites sit above that area. */
export function ProjectCard({ project }: { project: Project }) {
  const [cover] = project.screenshots
  return (
    <article className="border-line bg-surface hover:border-muted group relative flex h-full flex-col overflow-hidden rounded-xl border transition-[border-color,box-shadow] duration-200 hover:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)]">
      {cover && <ProjectCover shot={cover} />}
      <div className="flex grow flex-col p-5 sm:p-6">
        <h3 className="text-xl leading-tight">
          <Link
            to={`/projects/${project.slug}`}
            viewTransition
            className="after:absolute after:inset-0 after:rounded-xl"
          >
            {project.name}
          </Link>
        </h3>
        <p className="text-muted mt-1 text-sm">{project.context}</p>
        <p className="mt-3">{project.summary}</p>
        {project.status && <p className="mt-2 text-sm font-medium">{project.status}</p>}
        <TechStack names={mainStack(project.stack)} chips small className="mt-4 mb-5" />
        <p className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 font-semibold">
          <span aria-hidden className="group-hover:text-accent inline-flex items-center gap-1">
            View project
            <ArrowUpRight size={17} />
          </span>
          {project.featured &&
            project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="link relative z-1"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
        </p>
      </div>
    </article>
  )
}
