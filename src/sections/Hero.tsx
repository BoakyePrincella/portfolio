import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { buttonClass } from '../components/Button'
import { CvLink } from '../components/CvLink'
import { ExternalLink } from '../components/ExternalLink'
import { SectionLink } from '../components/SectionLink'
import { Stage } from '../components/Stage'
import { highlights } from '../data/highlights'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-label="Introduction" className="scroll-mt-16">
      <Stage className="overflow-hidden">
        <div className="shell grid gap-x-10 md:min-h-[min(46rem,calc(100svh-10.5rem))] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="self-center pt-12 pb-10 md:py-14">
            <h1 className="text-display hero-name">
              {profile.name.split(' ').map((word) => (
                <span
                  key={word}
                  className="block overflow-hidden pb-[0.14em] not-last:-mb-[0.14em]"
                >
                  <span className="block">{word} </span>
                </span>
              ))}
            </h1>
            <div className="hero-rise">
              <p className="mt-4 text-2xl font-semibold [font-stretch:86%]">
                {profile.title}, {profile.location}
              </p>
              <p className="text-muted mt-1 text-lg [font-stretch:85%]">
                {profile.focus.join(' | ')}
              </p>
              <p className="text-lead mt-6 max-w-[34rem]">{profile.intro}</p>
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
          <Portrait />
        </div>
      </Stage>
      <Highlights />
    </section>
  )
}

/** A cut-out figure standing in front of a panel, drifting apart slightly as the page scrolls. */
function Portrait() {
  const stage = useRef<HTMLDivElement>(null)
  const calm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] })
  const panelY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])

  return (
    <div
      ref={stage}
      className="relative mx-auto h-[26rem] w-full max-w-sm sm:h-[30rem] md:h-auto md:max-w-none"
    >
      <m.div
        aria-hidden
        className="absolute inset-x-[4%] top-[16%] -bottom-[14%] md:inset-x-0"
        style={{ y: calm ? 0 : panelY }}
      >
        <div className="hero-panel size-full rounded-t-lg" />
      </m.div>
      <img
        src="/portrait-cutout.webp"
        alt={`Portrait of ${profile.name}`}
        width={741}
        height={1317}
        fetchPriority="high"
        className="hero-figure absolute bottom-0 left-1/2 h-auto max-h-[98%] w-auto max-w-none -translate-x-1/2 md:max-h-[95%] md:max-w-[104%]"
      />
    </div>
  )
}

function Highlights() {
  return (
    <div className="border-line bg-surface border-b">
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
