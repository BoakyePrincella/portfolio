import { GraduationCap, School as SchoolIcon } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { development, schools, type School } from '../data/education'

export function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="grid gap-5 md:grid-cols-2">
        {schools.map((school) => (
          <li key={school.name}>
            <Reveal className="h-full">
              <SchoolCard school={school} />
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal>
        <h3 className="mt-12 text-xl">Professional development</h3>
        <dl className="mt-3 grid gap-x-10 md:grid-cols-2">
          {development.map((item) => (
            <div
              key={item.name}
              className="border-line flex items-baseline justify-between gap-6 border-b py-3.5"
            >
              <dt className="leading-snug font-medium">{item.name}</dt>
              <dd className="text-muted shrink-0 text-sm">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}

function SchoolCard({ school }: { school: School }) {
  const Icon = school.level === 'university' ? GraduationCap : SchoolIcon
  return (
    <article className="border-line bg-surface flex h-full gap-5 rounded-xl border p-5 sm:p-6">
      {school.logo ? (
        <img
          src={school.logo}
          alt=""
          width={72}
          height={72}
          className="border-line size-18 shrink-0 rounded-lg border"
        />
      ) : (
        <span className="bg-chip text-accent grid size-18 shrink-0 place-items-center rounded-lg">
          <Icon size={26} aria-hidden />
        </span>
      )}
      <div>
        <h3 className="text-xl leading-tight">{school.award}</h3>
        <p className="mt-1.5 leading-snug font-medium">{school.name}</p>
        {school.result && <p className="mt-1.5">{school.result}</p>}
        <p className="text-muted mt-1.5 text-sm">{school.period}</p>
      </div>
    </article>
  )
}
