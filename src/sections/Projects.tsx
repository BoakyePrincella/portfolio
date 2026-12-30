import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { featuredProjects, otherProjects, type Project } from '../data/projects'

export function Projects() {
  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="Workplace systems and a live product. Each case study says exactly which part was mine."
    >
      <CardGrid projects={featuredProjects} />
      <h3 className="mt-14 mb-5 text-xl">Personal, university and training projects</h3>
      <CardGrid projects={otherProjects} />
    </Section>
  )
}

function CardGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <Reveal delay={(index % 2) * 0.08} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
