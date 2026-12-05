import { describe, it, expect } from 'vitest'
import { handleRequest } from '../src/index.js'
import { matchSkills } from '../src/match.js'
import { extractText } from '../src/ai.js'
import { resume } from '../../shared/resume.js'

const env = { ALLOWED_ORIGIN: '*', AI: { run: async () => ({ response: 'Mocked answer' }) } }
const call = (path, init) => handleRequest(new Request(`https://api.test${path}`, init), env)
const post = (path, body) =>
  call(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

describe('GET endpoints', () => {
  it('health returns ok', async () => {
    const res = await call('/api/health')
    expect(res.status).toBe(200)
    expect((await res.json()).status).toBe('ok')
  })
  it('filters projects by tech', async () => {
    const res = await call('/api/projects?tech=React')
    const list = await res.json()
    expect(list.length).toBeGreaterThan(0)
    list.forEach((p) => expect(p.tech).toContain('React'))
  })
  it('returns 404 for unknown skill category', async () => {
    expect((await call('/api/skills?category=Nope')).status).toBe(404)
  })
  it('returns 404 JSON for unknown route and sets CORS', async () => {
    const res = await call('/nope')
    expect(res.status).toBe(404)
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('*')
  })
})

describe('POST endpoints', () => {
  it('ask validates input', async () => {
    expect((await post('/api/ask', { question: 'x' })).status).toBe(400)
  })
  it('ask returns the AI answer', async () => {
    const res = await post('/api/ask', { question: 'What are the backend skills?' })
    expect(res.status).toBe(200)
    expect((await res.json()).answer).toBe('Mocked answer')
  })
  it('ask returns 503 when AI fails', async () => {
    const bad = { ...env, AI: { run: async () => { throw new Error('boom') } } }
    const res = await handleRequest(new Request('https://api.test/api/ask', { method: 'POST', body: JSON.stringify({ question: 'hello there' }) }), bad)
    expect(res.status).toBe(503)
  })
  it('contact validates email', async () => {
    const res = await post('/api/contact', { name: 'Ann', email: 'bad', message: 'Hello there, nice site' })
    expect(res.status).toBe(400)
  })
  it('contact accepts valid message', async () => {
    const res = await post('/api/contact', { name: 'Ann', email: 'ann@example.com', message: 'Hello there, nice site' })
    expect(res.status).toBe(202)
  })
})

describe('helpers', () => {
  it('matches skills and finds gaps', () => {
    const r = matchSkills('We need React, Node.js and Kubernetes experience with REST APIs', resume.skills)
    expect(r.matched).toEqual(expect.arrayContaining(['React', 'Node.js', 'REST']))
    expect(r.gaps).toContain('kubernetes')
    expect(r.score).toBeGreaterThan(0)
  })
  it('does not confuse java with javascript', () => {
    expect(matchSkills('Strong JavaScript required', resume.skills).gaps).not.toContain('java')
  })
  it('extracts text from different AI response shapes', () => {
    expect(extractText({ response: ' hi ' })).toBe('hi')
    expect(extractText({ choices: [{ message: { content: 'yo' } }] })).toBe('yo')
  })
})
