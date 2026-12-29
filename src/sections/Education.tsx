import { Section } from '../components/Section'
import { degree, development } from '../data/education'

export function Education() {
  return (
    <Section id="education" title="Education" className="bg-surface">
      <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <h3 className="text-heading">{degree.award}</h3>
          <p className="mt-2 text-lg">{degree.school}</p>
          <p className="text-muted">{degree.date}</p>
          <p className="mt-6 text-2xl font-semibold [font-stretch:86%]">{degree.result}</p>
          <p className="text-muted">Cumulative Weighted Average (CWA) {degree.cwa}</p>
        </div>
        <div>
          <h3 className="text-xl">Professional development</h3>
          <dl className="border-line divide-line mt-4 divide-y border-y">
            {development.map((item) => (
              <div key={item.name} className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="leading-snug font-medium">{item.name}</dt>
                <dd className="text-muted shrink-0 text-sm">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
