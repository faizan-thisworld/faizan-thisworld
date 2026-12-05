import { useState } from 'react'
import { request } from '../api.js'

const SAMPLE =
  'We are hiring a Full Stack Engineer to build React front ends and Node.js REST APIs on AWS. You will use Docker, PostgreSQL and CI/CD pipelines, and help us add LLM-powered features. Kubernetes and GraphQL experience is a plus.'

export default function JobMatch() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const run = async () => {
    setLoading(true); setError(''); setResult(null)
    try {
      const r = await request('/api/match', { method: 'POST', body: { jobDescription: text } })
      if (r.ok) setResult(r.data); else setError(r.data?.error || 'Request failed')
    } catch { setError("Can't reach the API right now.") }
    setLoading(false)
  }

  return (
    <div className="glass match">
      <textarea
        rows={6}
        value={text}
        maxLength={4000}
        placeholder="Paste a job description here (at least 40 characters)…"
        onChange={(e) => setText(e.target.value)}
      />
      <div className="row">
        <button className="btn" onClick={run} disabled={loading || text.trim().length < 40}>{loading ? 'Analyzing…' : 'Analyze match'}</button>
        <button className="btn ghost" onClick={() => setText(SAMPLE)}>Use sample</button>
      </div>
      {error && <p className="err-text">{error}</p>}
      {result && (
        <div className="result">
          <div className="ring" style={{ '--p': result.score }}><span>{result.score}%</span></div>
          <div className="result-body">
            <p className="muted small">Matching skills</p>
            <div className="tags">{result.matched.length ? result.matched.map((s) => <span key={s} className="tag good">{s}</span>) : <span className="muted">none found</span>}</div>
            <p className="muted small">Not listed on this resume</p>
            <div className="tags">{result.gaps.length ? result.gaps.map((s) => <span key={s} className="tag warn">{s}</span>) : <span className="muted">no gaps detected</span>}</div>
            {result.summary && <p className="summary">{result.summary}</p>}
          </div>
        </div>
      )}
    </div>
  )
}
