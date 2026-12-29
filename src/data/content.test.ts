import { describe, expect, it } from 'vitest'
import { experience } from './experience'
import { findProject, projects } from './projects'

describe('content', () => {
  it('links roles only to projects that exist', () => {
    for (const slug of experience.flatMap((role) => role.projects)) {
      expect(findProject(slug), slug).toBeDefined()
    }
  })

  it('uses unique slugs', () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length)
  })

  it('leaves out projects that are not finished', () => {
    expect(JSON.stringify(projects)).not.toMatch(/momo|microfinance/i)
  })
})
