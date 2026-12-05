export default function Architecture() {
  return (
    <div className="glass arch-wrap">
      <div className="arch">
        <div className="node"><b>React app</b><small>Vite · GitHub Pages</small></div>
        <div className="arrow">REST / JSON →</div>
        <div className="node main"><b>Cloudflare Worker</b><small>Routing · validation · CORS · rate limiting · OpenAPI</small></div>
        <div className="arrow">AI binding →</div>
        <div className="node"><b>Workers AI</b><small>LLM grounded in resume data</small></div>
      </div>
      <div className="pipeline">
        {['git push', 'Test web + API', 'Build', 'Deploy Pages', 'Deploy Worker'].map((s, i) => (
          <div className="step" key={s}><span>{i + 1}</span>{s}</div>
        ))}
      </div>
      <p className="muted small">Every push to <code>main</code> runs tests for both the front end and the API. A failing test blocks the deploy.</p>
    </div>
  )
}
