import { Section } from '../components/Section'
import { Terminal } from '../terminal/Terminal'

export function TerminalSection() {
  return (
    <Section
      id="terminal"
      title="Prefer a command line?"
      intro="The same background, skills and projects, by command. Type one, or tap one to run it."
    >
      <Terminal />
    </Section>
  )
}
