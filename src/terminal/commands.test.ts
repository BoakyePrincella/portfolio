import { describe, expect, it } from 'vitest'
import { projects } from '../data/projects'
import { commands, completeInput, runCommand } from './commands'

const output = (input: string) => JSON.stringify(runCommand(input).blocks)

describe('runCommand', () => {
  it('supports every required command', () => {
    const required =
      'help about skills projects experience education github linkedin resume contact clear'
    expect(Object.keys(commands).sort()).toEqual(required.split(' ').sort())
    for (const name of required.split(' ').filter((item) => item !== 'clear')) {
      expect(runCommand(name).blocks.length, name).toBeGreaterThan(0)
    }
  })

  it('ignores case and extra whitespace', () => {
    expect(runCommand('   HeLp  ')).toEqual(runCommand('help'))
    expect(runCommand(' PROJECTS    SPMS ')).toEqual(runCommand('projects spms'))
  })

  it('does nothing for empty input', () => {
    expect(runCommand('   ')).toEqual({ blocks: [] })
  })

  it.each(['astrapos', 'AstraPOS', 'astra pos', 'astr apos'])(
    'finds AstraPOS from "%s"',
    (name) => {
      expect(output(`projects ${name}`)).toContain('"text":"AstraPOS"')
    },
  )

  it('opens every project by slug', () => {
    for (const project of projects) {
      expect(output(`projects ${project.slug}`)).toContain(`/projects/${project.slug}`)
    }
  })

  it('explains unknown projects and commands', () => {
    expect(output('projects nope')).toContain('No project called')
    expect(output('projcts')).toContain('Did you mean \\"projects\\"')
    expect(output('sudo rm -rf /')).toContain('not a command here')
    expect(output('constructor')).toContain('not a command here')
  })

  it('returns effects rather than performing them', () => {
    expect(runCommand('clear').effect).toEqual({ type: 'clear' })
    expect(runCommand('github').effect?.type).toBe('open')
  })
})

describe('completeInput', () => {
  it('completes commands and project names', () => {
    expect(completeInput('ab')).toBe('about')
    expect(completeInput('PROJECTS re')).toBe('projects reporting-system')
  })

  it('has nothing to offer when empty, finished or unknown', () => {
    expect(completeInput('')).toBeUndefined()
    expect(completeInput('about')).toBeUndefined()
    expect(completeInput('zzz')).toBeUndefined()
  })
})
