import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Project } from '../data/projects'
import { ProjectVisual } from '../visuals/ProjectVisual'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { TechStack } from './TechStack'

/** lead: full width. split: text beside visual. stacked: visual on top, for pairs. */
type CardLayout = 'lead' | 'split' | 'stacked'

const layouts: Record<CardLayout, string> = {
  lead: 'grid gap-8',
  split: 'grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14',
  stacked: 'flex h-full flex-col gap-7',
}

export function ProjectCard({ project, layout }: { project: Project; layout: CardLayout }) {
  const visual = project.visual && (
    <ProjectVisual id={project.visual} className={layout === 'stacked' ? 'lg:[&>div]:h-72' : ''} />
  )
  return (
    <Reveal className={layouts[layout]}>
      {layout === 'stacked' && visual}
      <article className={layout === 'lead' ? 'grid gap-x-14 gap-y-5 lg:grid-cols-2' : ''}>
        <div>
          <h3 className={layout === 'stacked' ? 'text-heading' : 'text-title'}>{project.name}</h3>
          <p className="text-muted mt-2">
            {project.context}. {project.ownership}.
          </p>
          {project.status && <p className="mt-1 font-medium">{project.status}</p>}
        </div>
        <div className={layout === 'lead' ? '' : 'mt-4'}>
          <p className="text-lg">{project.summary}</p>
          <TechStack names={project.stack.slice(0, 7)} className="mt-5" />
          <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link
              to={`/projects/${project.slug}`}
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
      </article>
      {layout !== 'stacked' && visual}
    </Reveal>
  )
}
