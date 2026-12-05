import { useEffect, useRef, useState } from 'react'
import { request } from '../api.js'

const SUGGESTIONS = ['What AI experience is listed?', 'Which backend skills are strongest?', 'Summarize the work experience']

export default function AskResume({ name }) {
  const [msgs, setMsgs] = useState([{ role: 'bot', text: `Hi! I'm an AI assistant that answers questions about ${name}, using only the resume data. Try one of the questions below.` }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const box = useRef(null)

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' }) }, [msgs, loading])

  const ask = async (q) => {
    const question = q.trim()
    if (!question || loading) return
    setMsgs((m) => [...m, { role: 'user', text: question }])
    setInput('')
    setLoading(true)
    try {
      const r = await request('/api/ask', { method: 'POST', body: { question } })
      setMsgs((m) => [...m, { role: 'bot', text: r.ok ? r.data.answer : r.data?.error || 'Something went wrong.', error: !r.ok }])
    } catch {
      setMsgs((m) => [...m, { role: 'bot', text: "Can't reach the API right now.", error: true }])
    }
    setLoading(false)
  }

  return (
    <div className="glass chat">
      <div className="chat-log" ref={box} aria-live="polite">
        {msgs.map((m, i) => <div key={i} className={`bubble ${m.role}${m.error ? ' err' : ''}`}>{m.text}</div>)}
        {loading && <div className="bubble bot dots"><i /><i /><i /></div>}
      </div>
      <div className="chips">
        {SUGGESTIONS.map((s) => <button key={s} className="chip" onClick={() => ask(s)} disabled={loading}>{s}</button>)}
      </div>
      <div className="chat-input">
        <input
          value={input}
          maxLength={300}
          placeholder="Ask anything about this resume…"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && ask(input)}
        />
        <button className="btn" onClick={() => ask(input)} disabled={loading || !input.trim()}>Ask</button>
      </div>
    </div>
  )
}
