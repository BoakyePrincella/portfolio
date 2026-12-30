import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { buttonClass } from '../components/Button'
import { CvLink } from '../components/CvLink'
import { ExternalLink } from '../components/ExternalLink'
import { SectionLink } from '../components/SectionLink'
import { highlights } from '../data/highlights'
import { portrait, profile } from '../data/profile'

export function Hero() {
  return (
    <section
      id="home"
      tabIndex={-1}
      aria-label="Introduction"
      className="flex flex-col lg:min-h-[calc(100svh-4rem)]"
    >
      <div className="shell grid grow items-center gap-12 py-12 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:py-14 lg:gap-16">
        <div>
          <h1 className="text-display hero-name">
            {profile.name.split(' ').map((word) => (
              <span key={word} className="block overflow-hidden pb-[0.12em] not-last:-mb-[0.12em]">
                <span className="block">{word} </span>
              </span>
            ))}
          </h1>
          <div className="hero-rise">
            <p className="mt-5 text-2xl font-semibold [font-stretch:86%]">
              {profile.title}, {profile.location}
            </p>
            <p className="text-muted mt-1 text-lg [font-stretch:85%]">
              {profile.focus.join(' | ')}
            </p>
            <p className="text-lead mt-6 max-w-xl">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
        </div>
        {portrait.available && <Portrait />}
      </div>
      <Highlights />
    </section>
  )
}

/** The photo drifts slightly inside its frame as the page scrolls. */
function Portrait() {
  const frame = useRef<HTMLDivElement>(null)
  const calm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '4%'])

  return (
    <div
      ref={frame}
      className="hero-portrait rounded-panel aspect-4/5 w-full max-w-md overflow-hidden md:max-h-[calc(100svh-15rem)] md:min-h-80 md:w-auto md:max-w-full md:justify-self-end"
    >
      <m.img
        src={portrait.src}
        alt={`Portrait of ${profile.name}`}
        width={1023}
        height={1279}
        fetchPriority="high"
        className="size-full object-cover object-top"
        style={{ y: calm ? 0 : y, scale: 1.045, originY: 1 }}
      />
    </div>
  )
}

function Highlights() {
  return (
    <div className="border-line bg-surface border-t">
      <ul className="shell hero-facts grid gap-x-10 gap-y-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <li key={item.title} className="leading-snug">
            <p className="text-lg font-semibold [font-stretch:86%]">{item.title}</p>
            <p className="text-muted mt-1 text-[0.9375rem]">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
