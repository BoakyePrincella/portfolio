import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ExternalLink } from '../components/ExternalLink'
import { Reveal } from '../components/Reveal'
import { SectionLink } from '../components/SectionLink'
import { Stage } from '../components/Stage'
import { TechStack } from '../components/TechStack'
import { findProject, projects, type Project } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { FramedScreenshot, ProjectMedia } from '../visuals/ProjectMedia'
import { ProjectVisual } from '../visuals/ProjectVisual'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const project = findProject(useParams().slug)
  // The key restarts entrance animations when moving from one case study to the next.
  return project ? <CaseStudy key={project.slug} project={project} /> : <NotFoundPage />
}

function CaseStudy({ project }: { project: Project }) {
  usePageMeta(`${project.name} | Princella Boakye`, project.summary)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!
  const hasMedia = Boolean(project.visual || project.screenshots.length)

  return (
    <article>
      <header>
        <Stage className={hasMedia ? 'pb-40 md:pb-56' : 'pb-16 md:pb-24'}>
          <div className="shell pt-8 md:pt-12">
            <SectionLink
              section="projects"
              className="text-muted hover:text-ink inline-flex items-center gap-2 py-2 transition-colors"
            >
              <ArrowLeft size={17} aria-hidden />
              All projects
            </SectionLink>
            <div className="hero-rise mt-8 grid items-end gap-x-14 gap-y-6 md:mt-14 lg:grid-cols-[1.3fr_1fr]">
              <h1 className="text-page">{project.name}</h1>
              <div>
                <p className="text-lead">{project.summary}</p>
                {project.links.length > 0 && (
                  <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {project.links.map((link) => (
                      <ExternalLink key={link.href} href={link.href}>
                        {link.label}
                      </ExternalLink>
                    ))}
                  </p>
                )}
              </div>
            </div>
          </div>
        </Stage>
      </header>

      <div className="shell">
        {hasMedia && (
          <div className="-mt-28 grid gap-10 md:-mt-40">
            <ProjectMedia project={project} />
            <MoreMedia project={project} />
          </div>
        )}
        <Facts project={project} />
        <Story project={project} />
      </div>
      <NextProject project={next} />
    </article>
  )
}

/** Anything not already used as the leading image. */
function MoreMedia({ project }: { project: Project }) {
  const [lead, ...rest] = project.screenshots
  return (
    <>
      {rest.map((shot) => (
        <FramedScreenshot key={shot.src} shot={shot} />
      ))}
      {lead && project.visual && <ProjectVisual id={project.visual} />}
    </>
  )
}

function Facts({ project }: { project: Project }) {
  const facts = [
    { term: 'Context', detail: project.context },
    { term: 'My part', detail: project.ownership },
    ...(project.status ? [{ term: 'Status', detail: project.status }] : []),
  ]
  return (
    <dl className="mt-14 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.term}>
          <dt className="text-muted">{fact.term}</dt>
          <dd className="mt-0.5 text-lg leading-snug font-semibold [font-stretch:88%]">
            {fact.detail}
          </dd>
        </div>
      ))}
      {project.stack.length > 0 && (
        <div className="border-line border-t pt-7 sm:col-span-full">
          <dt className="text-muted mb-3">Built with</dt>
          <dd>
            <TechStack names={project.stack} />
          </dd>
        </div>
      )}
    </dl>
  )
}

function Story({ project }: { project: Project }) {
  return (
    <div className="mt-20 grid gap-20 pb-24 md:mt-28 md:gap-28 md:pb-36">
      <Block title="The problem">
        <p className="text-2xl leading-snug md:text-[1.75rem]">{project.problem}</p>
      </Block>
      <Block title="What I did">
        <p className="mb-7 text-lg">{project.role}</p>
        <LineList items={project.contributions} />
      </Block>
      <Block title="Important features">
        <LineList items={project.features} columns />
      </Block>
      <Block title="Engineering notes">
        <div className="grid gap-9">
          {project.considerations.map((item) => (
            <Reveal key={item.title} className="border-accent border-l-2 pl-6">
              <h3 className="text-2xl leading-tight">{item.title}</h3>
              <p className="text-muted mt-2 text-lg">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </Block>
      {project.sharingNote && (
        <Block title="Source and screens">
          <p className="text-muted text-lg">{project.sharingNote}</p>
        </Block>
      )}
    </div>
  )
}

/** The heading stays in view on wide screens while its content scrolls past. */
function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-14 gap-y-5 md:grid-cols-[1fr_2.1fr]">
      <h2 className="text-heading self-start md:sticky md:top-24">{title}</h2>
      <Reveal>{children}</Reveal>
    </section>
  )
}

function LineList({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={`grid gap-x-10 ${columns ? 'sm:grid-cols-2' : ''}`}>
      {items.map((item) => (
        <li key={item} className="border-line border-t py-4 leading-snug">
          {item}
        </li>
      ))}
    </ul>
  )
}

function NextProject({ project }: { project: Project }) {
  return (
    <nav aria-label="Next project" className="ink-section">
      <Link
        to={`/projects/${project.slug}`}
        viewTransition
        className="shell group flex items-end justify-between gap-8 py-16 md:py-24"
      >
        <span>
          <span className="text-muted text-lg">Next project</span>
          <span className="text-title mt-2 block font-semibold tracking-tight [font-stretch:84%]">
            {project.name}
          </span>
        </span>
        <ArrowRight
          size={48}
          aria-hidden
          className="text-accent mb-1 shrink-0 transition-transform duration-300 group-hover:translate-x-3"
        />
      </Link>
    </nav>
  )
}
