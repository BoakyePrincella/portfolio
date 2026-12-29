import { Section } from '../components/Section'

const path = [
  { when: 'Now', what: 'Software Engineer at AgroCrown West Africa' },
  { when: '2025 – 2026', what: 'National Service as a software developer at AgroCrown' },
  { when: '2025', what: 'First Class degree in Computer Engineering, KNUST' },
  { when: '2023', what: 'IT and software internship at the Electricity Company of Ghana' },
]

export function About() {
  return (
    <Section
      id="about"
      title="From computer engineering to software people use at work"
      className="bg-surface"
    >
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="grid max-w-2xl content-start gap-5 text-lg">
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
        </div>
        <dl className="border-line divide-line h-fit divide-y border-y">
          {path.map((item) => (
            <div key={item.when} className="py-4">
              <dt className="text-muted text-sm">{item.when}</dt>
              <dd className="leading-snug font-medium">{item.what}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
