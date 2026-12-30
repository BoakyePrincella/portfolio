import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button, buttonClass } from '../components/Button'
import { ContactForm } from '../components/ContactForm'
import { CvLink } from '../components/CvLink'
import { ExternalLink } from '../components/ExternalLink'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

type CopyState = 'idle' | 'copied' | 'failed'

export function Contact() {
  return (
    <Section
      id="contact"
      title="Let’s talk about what you’re building"
      intro="I’m glad to hear about software engineering, backend, full-stack and junior cloud or DevOps roles, and about freelance projects."
      className="accent-section"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <Reveal>
          <p className="text-muted mb-2">Prefer email?</p>
          <a
            href={`mailto:${profile.email}`}
            className="link text-[clamp(1.125rem,0.55rem+2.6vw,2.25rem)] leading-tight font-semibold break-words [font-stretch:80%]"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyEmail />
            <CvLink className={buttonClass('secondary')} />
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <span className="text-muted">Based in {profile.location}</span>
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}

function CopyEmail() {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 3000)
    return () => clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const label = {
    idle: 'Copy email address',
    copied: 'Email address copied',
    failed: 'Couldn’t copy. Select it above.',
  }[state]

  return (
    <>
      <Button variant="primary" onClick={copy}>
        {state === 'copied' ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
        {label}
      </Button>
      <span role="status" className="sr-only">
        {state === 'idle' ? '' : label}
      </span>
    </>
  )
}
