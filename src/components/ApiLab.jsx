import { useState } from 'react'
import { API_URL, labEndpoints, request, formatMs } from '../api.js'

const bodyText = (e) => (e.body ? JSON.stringify(e.body, null, 2) : '')

export default function ApiLab() {
  const [active, setActive] = useState(labEndpoints[0])
  const [body, setBody] = useState(bodyText(labEndpoints[0]))
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const pick = (e) => { setActive(e); setBody(bodyText(e)); setResult(null) }

  const send = async () => {
    setLoading(true)
    try {
      const opts = { method: active.method }
      if (active.method === 'POST') {
        try { opts.body = JSON.parse(body) }
        catch { setResult({ status: 0, ok: false, ms: 0, data: { error: 'Invalid JSON in request body' } }); setLoading(false); return }
      }
      setResult(await request(active.path, opts))
    } catch {
      setResult({ status: 0, ok: false, ms: 0, data: { error: 'Network error / API unreachable' } })
    }
    setLoading(false)
  }

  return (
    <div className="lab">
      <div className="endpoints">
        {labEndpoints.map((e) => (
          <button key={e.id} className={`ep${e.id === active.id ? ' active' : ''}`} onClick={() => pick(e)}>
            <span className={`method ${e.method}`}>{e.method}</span>{e.path.split('?')[0]}
          </button>
        ))}
        <a className="ep docs" href={`${API_URL}/api/docs`} target="_blank" rel="noreferrer">📘 Swagger / OpenAPI docs ↗</a>
      </div>
      <div className="glass panel">
        <div className="urlbar">
          <span className={`method ${active.method}`}>{active.method}</span>
          <code>{API_URL + active.path}</code>
          <button className="send" onClick={send} disabled={loading}>{loading ? '…' : 'Send'}</button>
        </div>
        <p className="muted small">{active.note}</p>
        {active.method === 'POST' && (
          <textarea className="code" rows={5} value={body} onChange={(e) => setBody(e.target.value)} spellCheck={false} aria-label="Request body" />
        )}
        {result && (
          <>
            <p>
              <span className={`badge ${result.ok ? 'ok' : 'bad'}`}>{result.status || 'ERR'}</span>
              <span className="muted small"> {result.ms ? formatMs(result.ms) : ''}</span>
            </p>
            <pre>{JSON.stringify(result.data, null, 2)}</pre>
          </>
        )}
      </div>
    </div>
  )
}
