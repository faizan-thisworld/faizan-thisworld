import { describe, it, expect } from 'vitest'
import { formatMs, labEndpoints } from './api.js'
import { resume } from '../shared/resume.js'

describe('frontend helpers', () => {
  it('formats durations', () => {
    expect(formatMs(250)).toBe('250 ms')
    expect(formatMs(1500)).toBe('1.50 s')
  })
  it('API lab endpoints are well-formed', () => {
    labEndpoints.forEach((e) => {
      expect(e.path.startsWith('/api/')).toBe(true)
      if (e.method === 'POST') expect(typeof e.body).toBe('object')
    })
  })
  it('resume data has everything the page renders', () => {
    expect(resume.profile.name).toBeTruthy()
    expect(Object.keys(resume.skills).length).toBeGreaterThan(0)
    resume.projects.forEach((p) => expect(Array.isArray(p.tech)).toBe(true))
  })
})
