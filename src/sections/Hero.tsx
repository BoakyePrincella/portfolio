import { buttonClass } from '../components/Button'
import { CvLink } from '../components/CvLink'
import { ExternalLink } from '../components/ExternalLink'
import { SectionLink } from '../components/SectionLink'
import { portrait, profile } from '../data/profile'

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-label="Introduction">
      <div className="shell grid items-center gap-12 py-12 md:py-16 lg:min-h-[calc(100svh-4rem)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className="text-display">{profile.name}</h1>
          <p className="mt-6 text-2xl font-semibold [font-stretch:86%]">
            {profile.title}, {profile.location}
          </p>
          <p className="text-muted mt-1 text-lg [font-stretch:85%]">{profile.focus.join(' | ')}</p>
          <p className="text-lead mt-6 max-w-xl">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SectionLink section="projects" className={buttonClass('primary')}>
              View projects
            </SectionLink>
            <CvLink className={buttonClass('secondary')} />
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <SectionLink section="contact" className="link">
              Let’s connect
            </SectionLink>
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </p>
        </div>
        {portrait.available && (
          <img
            src={portrait.src}
            alt={`Portrait of ${profile.name}`}
            width={1023}
            height={1279}
            fetchPriority="high"
            className="hero-portrait rounded-panel h-auto w-full max-w-md md:max-h-[calc(100svh-9rem)] md:w-auto md:max-w-full md:justify-self-end"
          />
        )}
      </div>
    </section>
  )
}
