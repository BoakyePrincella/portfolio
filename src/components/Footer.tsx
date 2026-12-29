import { profile } from '../data/profile'
import { ExternalLink } from './ExternalLink'

export function Footer() {
  const quiet = 'text-muted hover:text-ink py-2'
  return (
    <footer className="border-line border-t">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8">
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
