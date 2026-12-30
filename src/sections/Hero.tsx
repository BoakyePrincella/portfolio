import { Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { siGithub } from 'simple-icons'
import { buttonClass } from '../components/Button'
import { CvLink } from '../components/CvLink'
import { SectionLink } from '../components/SectionLink'
import { TechStack } from '../components/TechStack'
import { profile } from '../data/profile'

const mainStack = [
  'Laravel',
  'PHP',
  'React',
  'TypeScript',
  'PostgreSQL',
  'MySQL',
  'Python',
  'Docker',
  'Git',
]

const linkedinPath =
  'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z'

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-label="Introduction" className="fade-in">
      <div className="shell flex flex-col-reverse gap-x-12 gap-y-8 pt-12 pb-14 md:flex-row md:items-center md:justify-between md:pt-20 md:pb-16">
        <div className="max-w-[40rem]">
          <h1 className="text-display">
            Hi, I’m <span className="text-accent">{profile.name}</span>.
            <br />I build reliable software.
          </h1>
          <p className="text-muted text-lead mt-5 max-w-[34rem]">{profile.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <SectionLink section="projects" className={buttonClass('primary')}>
              View projects
            </SectionLink>
            <CvLink className={buttonClass('secondary')} />
          </div>
          <ul className="mt-7 flex gap-3">
            <IconLink href={profile.github} label="GitHub">
              <BrandIcon path={siGithub.path} />
            </IconLink>
            <IconLink href={profile.linkedin} label="LinkedIn">
              <BrandIcon path={linkedinPath} />
            </IconLink>
            <IconLink href={`mailto:${profile.email}`} label="Email">
              <Mail size={19} aria-hidden />
            </IconLink>
          </ul>
        </div>
        <img
          src="/portrait.jpg"
          alt={`Portrait of ${profile.name}`}
          width={640}
          height={640}
          fetchPriority="high"
          className="size-36 shrink-0 rounded-full object-cover sm:size-44 md:size-64 lg:size-72"
        />
      </div>
      <div className="shell pb-4">
        <h2 className="mb-4 text-lg font-semibold">Tech stack</h2>
        <TechStack names={mainStack} chips />
      </div>
    </section>
  )
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <li>
      <a
        href={href}
        aria-label={external ? `${label} (opens in a new tab)` : label}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className="border-line bg-surface hover:border-ink grid size-11 place-items-center rounded-full border transition-colors"
      >
        {children}
      </a>
    </li>
  )
}

function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[1.15rem]" fill="currentColor">
      <path d={path} />
    </svg>
  )
}
