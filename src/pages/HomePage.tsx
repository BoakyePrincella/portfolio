import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Education } from '../sections/Education'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Skills } from '../sections/Skills'
import { TerminalSection } from '../sections/TerminalSection'

export function HomePage() {
  usePageMeta(
    `${profile.name} | ${profile.title}`,
    'Portfolio of Princella Boakye, a Software Engineer focused on backend development, full-stack applications, software architecture, and cloud engineering.',
  )
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <TerminalSection />
      <Contact />
    </>
  )
}
