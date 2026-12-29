import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ExternalLink } from '../components/ExternalLink'
import { SectionLink } from '../components/SectionLink'
import { TechStack } from '../components/TechStack'
import { findProject, projects, type Project } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { ProjectVisual } from '../visuals/ProjectVisual'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const project = findProject(useParams().slug)
  return project ? <CaseStudy project={project} /> : <NotFoundPage />
}

function CaseStudy({ project }: { project: Project }) {
  usePageMeta(`${project.name} | Princella Boakye`, project.summary)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!

  return (
    <article className="shell pt-8 pb-20 md:pt-12 md:pb-28">
      <SectionLink
        section="projects"
        className="text-muted hover:text-ink inline-flex items-center gap-2 py-2"
      >
        <ArrowLeft size={17} aria-hidden />
        All projects
      </SectionLink>

      <header className="mt-6 max-w-4xl">
        <h1 className="text-title md:text-[3.5rem]">{project.name}</h1>
        <p className="text-muted text-lead mt-5 max-w-2xl">{project.summary}</p>
      </header>

      <Facts project={project} />

      {project.visual && <ProjectVisual id={project.visual} className="mt-10" />}
      <Screenshots project={project} />

      <div className="mt-16 grid gap-14 md:mt-20">
        <Block title="The problem">
          <p className="text-lead">{project.problem}</p>
        </Block>
        <Block title="What I did">
          <p className="mb-5">{project.role}</p>
          <Bullets items={project.contributions} />
        </Block>
        <Block title="Important features">
          <Bullets items={project.features} />
        </Block>
        <Block title="Engineering notes">
          <div className="grid gap-7">
            {project.considerations.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl">{item.title}</h3>
                <p className="text-muted mt-1.5">{item.body}</p>
              </div>
            ))}
          </div>
        </Block>
        {project.sharingNote && (
          <Block title="Source and screens">
            <p className="text-muted">{project.sharingNote}</p>
          </Block>
        )}
      </div>

      <nav aria-label="Next project" className="border-line mt-20 border-t pt-8">
        <p className="text-muted">Next project</p>
        <Link
          to={`/projects/${next.slug}`}
          className="text-heading hover:text-accent group mt-1 inline-flex items-center gap-3 font-semibold transition-colors [font-stretch:84%]"
        >
          {next.name}
          <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </article>
  )
}

function Facts({ project }: { project: Project }) {
  const facts = [
    { term: 'Context', detail: project.context },
    { term: 'My part', detail: project.ownership },
    ...(project.status ? [{ term: 'Status', detail: project.status }] : []),
  ]
  return (
    <>
      <dl className="border-line mt-10 grid gap-x-10 gap-y-5 border-y py-6 sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.term} className="grid gap-x-4 lg:grid-cols-[6.5rem_1fr]">
            <dt className="text-muted">{fact.term}</dt>
            <dd className="font-medium">{fact.detail}</dd>
          </div>
        ))}
        {project.stack.length > 0 && (
          <div className="grid gap-x-4 gap-y-2 sm:col-span-2 lg:grid-cols-[6.5rem_1fr]">
            <dt className="text-muted">Built with</dt>
            <dd>
              <TechStack names={project.stack} />
            </dd>
          </div>
        )}
      </dl>
      {project.links.length > 0 && (
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {project.links.map((link) => (
            <ExternalLink key={link.href} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </p>
      )}
    </>
  )
}

function Screenshots({ project }: { project: Project }) {
  if (project.screenshots.length === 0) return null
  return (
    <div className="mt-10 grid gap-6">
      {project.screenshots.map((shot) => (
        <img
          key={shot.src}
          {...shot}
          loading="lazy"
          className="border-line rounded-panel h-auto w-full border"
        />
      ))}
    </div>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-4 md:grid-cols-[1fr_2fr]">
      <h2 className="text-heading">{title}</h2>
      <div className="max-w-[42rem]">{children}</div>
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="marker:text-accent grid list-disc gap-2.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
