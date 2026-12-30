import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'

export function About() {
  return (
    <Section id="about" title="From computer engineering to software people use at work">
      <Reveal className="grid gap-x-12 gap-y-5 md:grid-cols-3">
        <p>
          I studied Computer Engineering at KNUST. Alongside the degree I interned in IT and
          software at the Electricity Company of Ghana, joined the ALX Software Engineering
          Programme, and built projects with classmates and collaborators.
        </p>
        <p>
          During my National Service at AgroCrown I built software for security posts and factory
          teams, where the people using it are not technical and the system has to fit the work. In
          October 2026 I joined AgroCrown West Africa as a Software Engineer.
        </p>
        <p>
          Backend work is where I’m most at home: data models, access rules, and the logic that
          keeps records correct. I’m now extending that into Linux, containers, automation and cloud
          infrastructure.
        </p>
      </Reveal>
    </Section>
  )
}
