import { Link } from 'react-router'
import { ProjectCard, projectAnchor } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionLink } from '../components/SectionLink'
import { TechStack } from '../components/TechStack'
import { featuredProjects, otherProjects, type Project } from '../data/projects'
import { useActiveSection } from '../hooks/useActiveSection'

const anchors = featuredProjects.map((project) => projectAnchor(project.slug))

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Workplace systems and a live product first. Each case study says exactly which part was mine."
    >
      <div className="grid gap-x-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <ProjectIndex />
        <div className="grid gap-28 md:gap-40">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

      <Reveal>
        <h3 className="text-heading mt-28 mb-8 md:mt-40">
          Personal, university and training projects
        </h3>
      </Reveal>
      <ul className="border-line divide-line divide-y border-y">
        {otherProjects.map((project) => (
          <OtherProject key={project.slug} project={project} />
        ))}
      </ul>
    </Section>
  )
}

/** Stays beside the featured projects on wide screens and marks the one being read. */
function ProjectIndex() {
  const active = useActiveSection(anchors, true)
  return (
    <nav aria-label="Featured projects" className="hidden lg:block">
      <ul className="border-line sticky top-28 border-l">
        {featuredProjects.map((project) => {
          const anchor = projectAnchor(project.slug)
          return (
            <li key={project.slug}>
              <SectionLink
                section={anchor}
                current={active === anchor}
                className="text-muted hover:text-ink aria-[current]:text-ink before:bg-accent relative block py-2.5 pl-5 leading-snug font-medium transition-colors before:absolute before:inset-y-0 before:-left-px before:w-0.5 before:origin-top before:scale-y-0 before:transition-transform before:duration-500 aria-[current]:before:scale-y-100"
              >
                {project.name}
              </SectionLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function OtherProject({ project }: { project: Project }) {
  return (
    <li>
      <Reveal>
        <Link
          to={`/projects/${project.slug}`}
          viewTransition
          className="group hover:bg-surface -mx-4 grid gap-x-8 gap-y-1 rounded-md px-4 py-6 transition-colors md:grid-cols-[15rem_1fr_13rem] md:items-baseline"
        >
          <span className="group-hover:text-accent text-xl leading-tight font-semibold underline-offset-4 [font-stretch:86%] group-hover:underline">
            {project.name}
          </span>
          <div>
            <p>{project.summary}</p>
            <TechStack names={project.stack} className="mt-3 text-sm" />
          </div>
          <span className="text-muted">{project.context}</span>
        </Link>
      </Reveal>
    </li>
  )
}
