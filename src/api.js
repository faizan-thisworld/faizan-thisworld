// Set VITE_API_URL at build time (GitHub repo variable API_URL). Falls back to local wrangler dev.
export const API_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:8787').replace(/\/$/, '')

export const formatMs = (ms) => (ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(2)} s`)

export async function request(path, { method = 'GET', body } = {}) {
  const url = API_URL + path
  const start = performance.now()
  const res = await fetch(url, {
    method,
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  const ms = performance.now() - start
  const data = await res.json().catch(() => null)
  return { url, status: res.status, ok: res.ok, ms, data }
}

export const labEndpoints = [
  { id: 'health', method: 'GET', path: '/api/health', note: 'Liveness check' },
  { id: 'profile', method: 'GET', path: '/api/profile', note: 'Profile resource' },
  { id: 'skills', method: 'GET', path: '/api/skills?category=Backend', note: 'Query-param filtering. Try another category, or an unknown one for a 404.' },
  { id: 'projects', method: 'GET', path: '/api/projects?tech=React', note: 'Filter projects by technology' },
  { id: 'ask', method: 'POST', path: '/api/ask', note: 'LLM (Cloudflare Workers AI) answers from resume data only', body: { question: 'What backend skills are listed?' } },
  {
    id: 'match', method: 'POST', path: '/api/match', note: 'Deterministic skill scoring + AI summary',
    body: { jobDescription: 'Looking for a full stack engineer with React, Node.js, REST API design, Docker and Kubernetes. Experience with CI/CD and LLM integrations is a plus.' },
  },
  { id: 'contact', method: 'POST', path: '/api/contact', note: 'Server-side validation: this body is invalid on purpose, so expect a 400', body: { name: 'Ann', email: 'ann@example.com', message: 'Hi' } },
]
