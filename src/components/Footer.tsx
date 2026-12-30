import { profile } from '../data/profile'
import { sections } from '../data/sections'
import { ExternalLink } from './ExternalLink'
import { SectionLink } from './SectionLink'

export function Footer() {
  const quiet = 'text-muted hover:text-ink py-2'
  return (
    <footer className="border-line border-t">
      <nav aria-label="All sections" className="shell pt-8">
        <ul className="flex flex-wrap gap-x-6">
          {sections.map((section) => (
            <li key={section.id}>
              <SectionLink section={section.id} className={`${quiet} block`}>
                {section.label}
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pt-2 pb-8">
        <p className="text-muted">
          © {new Date().getFullYear()} {profile.name}, {profile.location}
        </p>
        <div className="flex flex-wrap gap-x-6">
          <a href={`mailto:${profile.email}`} className={quiet}>
            Email
          </a>
          <ExternalLink href={profile.github} className={quiet}>
            GitHub
          </ExternalLink>
          <ExternalLink href={profile.linkedin} className={quiet}>
            LinkedIn
          </ExternalLink>
        </div>
      </div>
    </footer>
  )
}
