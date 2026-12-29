import { Link } from 'react-router'
import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { TechStack } from '../components/TechStack'
import { featuredProjects, otherProjects } from '../data/projects'

export function Projects() {
  const [lead, second, ...pair] = featuredProjects
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Workplace systems first, then personal, university and training work. Each case study says exactly which part was mine."
      className="bg-surface [&_figure>div]:swap-surfaces"
    >
      <div className="grid gap-24 md:gap-32">
        {lead && <ProjectCard project={lead} layout="lead" />}
        {second && <ProjectCard project={second} layout="split" />}
        <div className="grid gap-x-14 gap-y-24 lg:grid-cols-2">
          {pair.map((project) => (
            <ProjectCard key={project.slug} project={project} layout="stacked" />
          ))}
        </div>
      </div>

      <h3 className="text-heading mt-24 mb-6 md:mt-32">
        Personal, university and training projects
      </h3>
      <ul className="border-line divide-line divide-y border-y">
        {otherProjects.map((project) => (
          <li key={project.slug}>
            <Link
              to={`/projects/${project.slug}`}
              className="group hover:bg-bg -mx-4 grid gap-x-8 gap-y-1 rounded-md px-4 py-5 transition-colors md:grid-cols-[15rem_1fr_15rem] md:items-baseline"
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
          </li>
        ))}
      </ul>
    </Section>
  )
}
