import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { degree, development } from '../data/education'

export function About() {
  return (
    <Section
      className="bg-surface"
      id="about"
      title="From computer engineering to software people use at work"
    >
      <div className="grid gap-x-20 gap-y-16 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="grid max-w-2xl content-start gap-6 text-lg">
          <p>
            I studied Computer Engineering at KNUST. Alongside the degree I interned in IT and
            software at the Electricity Company of Ghana, joined the ALX Software Engineering
            Programme, and built projects with classmates and collaborators.
          </p>
          <p>
            During my National Service at AgroCrown I built software for security posts and factory
            teams, where the people using it are not technical and the system has to fit the work.
            In October 2026 I joined AgroCrown West Africa as a Software Engineer.
          </p>
          <p>
            Backend work is where I’m most at home: data models, access rules, and the logic that
            keeps records correct. I’m now extending that into Linux, containers, automation and
            cloud infrastructure.
          </p>
        </Reveal>
        <Education />
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Reveal delay={0.12}>
      <h3 className="text-heading">{degree.award}</h3>
      <p className="mt-2">{degree.school}</p>
      <p className="text-muted">
        {degree.result}, CWA {degree.cwa}. {degree.date}.
      </p>
      <h4 className="mt-9 text-lg font-semibold [font-stretch:86%]">Professional development</h4>
      <dl className="border-line divide-line mt-3 divide-y border-y">
        {development.map((item) => (
          <div key={item.name} className="flex items-baseline justify-between gap-6 py-3.5">
            <dt className="leading-snug font-medium">{item.name}</dt>
            <dd className="text-muted shrink-0 text-sm">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}
