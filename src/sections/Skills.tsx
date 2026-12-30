import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { TechIcon } from '../components/TechStack'
import { skillTiers, type SkillTier } from '../data/skills'

/** Tiers step down in weight, so the layout itself separates experience from learning. */
const tierStyle: Record<SkillTier['id'], { groups: string; skills: string }> = {
  practical: { groups: 'md:grid-cols-3', skills: 'text-xl font-semibold [font-stretch:88%]' },
  working: { groups: '', skills: 'text-lg font-medium' },
  developing: { groups: '', skills: 'text-muted' },
}

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      intro="Grouped by how I have used them, because working with a tool on a real system is different from studying it."
    >
      <div className="grid gap-14">
        {skillTiers.map((tier) => (
          <Tier key={tier.id} tier={tier} />
        ))}
      </div>
    </Section>
  )
}

function Tier({ tier }: { tier: SkillTier }) {
  const style = tierStyle[tier.id]
  return (
    <Reveal className="border-line grid gap-x-12 gap-y-6 border-t pt-6 lg:grid-cols-[17rem_1fr]">
      <div className="max-w-md">
        <h3 className="text-xl leading-tight">{tier.name}</h3>
        <p className="text-muted mt-2 text-[0.9375rem] leading-snug">{tier.description}</p>
      </div>
      <div className={`grid gap-8 ${style.groups}`}>
        {tier.groups.map((group) => (
          <div key={group.name}>
            <h4 className="text-muted mb-2">{group.name}</h4>
            <ul
              className={`${style.skills} ${tier.groups.length > 1 ? 'grid gap-1.5 leading-snug' : 'flex flex-wrap gap-x-7 gap-y-2'}`}
            >
              {group.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2.5">
                  <TechIcon name={skill} />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
