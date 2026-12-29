import { Link } from 'react-router'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { experience, type Role } from '../data/experience'
import { findProject } from '../data/projects'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {experience.map((role) => (
          <li key={`${role.organization}-${role.period}`} className="group">
            <Reveal className="grid md:grid-cols-[14rem_1fr] lg:grid-cols-[18rem_1fr]">
              <p
                className={`pb-1 md:pt-0.5 ${role.current ? 'text-accent font-semibold' : 'text-muted'}`}
              >
                {role.period}
              </p>
              <div className="border-line relative pb-12 group-last:pb-0 md:border-l md:pl-10">
                <span
                  aria-hidden
                  className={`absolute top-2 -left-[7px] hidden size-[13px] rounded-full border-[3px] md:block ${role.current ? 'border-accent bg-accent' : 'border-muted bg-bg'}`}
                />
                <RoleDetails role={role} />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function RoleDetails({ role }: { role: Role }) {
  const linked = role.projects.flatMap((slug) => findProject(slug) ?? [])
  return (
    <>
      <h3 className="text-2xl leading-tight">{role.title}</h3>
      <p className="text-lg">{role.organization}</p>
      {role.summary && <p className="text-muted">{role.summary}</p>}
      <ul className="marker:text-muted mt-4 grid max-w-2xl list-disc gap-2 pl-5">
        {role.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {linked.length > 0 && (
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {linked.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="link">
              {project.name}
            </Link>
          ))}
        </p>
      )}
      {role.photo && (
        <figure className="mt-8 max-w-2xl">
          <img
            src={role.photo.src}
            alt={role.photo.alt}
            width={role.photo.width}
            height={role.photo.height}
            loading="lazy"
            className="rounded-panel h-auto w-full"
          />
          <figcaption className="text-muted mt-2.5 text-sm">{role.photo.caption}</figcaption>
        </figure>
      )}
    </>
  )
}
