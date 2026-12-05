import { useEffect, useState } from 'react'
import { useResume, useReveal, useTheme, useTyping } from './hooks.js'
import { formatMs } from './api.js'
import AskResume from './components/AskResume.jsx'
import JobMatch from './components/JobMatch.jsx'
import ApiLab from './components/ApiLab.jsx'
import Architecture from './components/Architecture.jsx'

function Section({ id, kicker, title, children }) {
  return (
    <section id={id} className="section reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Repos({ user }) {
  const [repos, setRepos] = useState(null)
  useEffect(() => {
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=8`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setRepos(d.filter((r) => !r.fork).slice(0, 6)))
      .catch(() => setRepos([]))
  }, [user])
  if (repos === null) return <p className="muted">Loading from the GitHub API…</p>
  if (!repos.length) return <p className="muted">No public repos to show right now.</p>
  return (
    <div className="grid">
      {repos.map((r) => (
        <a key={r.id} className="glass card link" href={r.html_url} target="_blank" rel="noreferrer">
          <strong>{r.name}</strong>
          <span className="muted small">{r.description || 'No description'}</span>
          <span className="muted small">{r.language || '—'} · ★ {r.stargazers_count}</span>
        </a>
      ))}
    </div>
  )
}

function StatusPill({ status }) {
  if (status.state === 'live') return <span className="pill live">● API live · {formatMs(status.ms)}</span>
  if (status.state === 'offline') return <span className="pill off">○ API offline · cached data</span>
  return <span className="pill">… connecting to API</span>
}

export default function App() {
  const { resume, status } = useResume()
  const [theme, toggleTheme] = useTheme()
  const { profile, skills, experience, projects } = resume
  const typed = useTyping(profile.roles || [profile.title])
  useReveal()

  return (
    <>
      <div className="blob b1" /><div className="blob b2" />
      <nav className="nav glass">
        <strong className="brand">{profile.name}</strong>
        <div className="links">
          <a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a>
          <a href="#ai">AI</a><a href="#api">API</a><a href="#stack">CI/CD</a>
        </div>
        <div className="navr">
          <StatusPill status={status} />
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'dark' ? '☀️' : '🌙'}</button>
        </div>
      </nav>

      <header className="hero">
        <p className="badge-avail">{profile.availability}</p>
        <h1 className="grad">{profile.name}</h1>
        <h3 className="typed">{typed}<span className="caret">|</span></h3>
        <p className="lead">{profile.tagline}</p>
        <div className="actions">
          <a className="btn" href="#ai">Ask my resume ✨</a>
          <a className="btn ghost" href="#api">Try the API</a>
          <button className="btn ghost noprint" onClick={() => window.print()}>Download PDF</button>
        </div>
        <div className="socials">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">GitHub</a>
          <span className="muted">📍 {profile.location}</span>
        </div>
      </header>

      <main>
        <Section id="about" kicker="About" title="Skills">
          <p className="muted lead2">{profile.summary}</p>
          <div className="grid">
            {Object.entries(skills).map(([group, items]) => (
              <div className="glass card" key={group}>
                <strong>{group}</strong>
                <div className="tags">{items.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" kicker="Career" title="Experience">
          <div className="timeline">
            {experience.map((x) => (
              <div className="glass card job" key={x.role + x.company}>
                <div className="jobhead"><strong>{x.role} · {x.company}</strong><span className="muted small">{x.period}</span></div>
                <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" kicker="Work" title="Projects">
          <div className="grid">
            {projects.map((p) => (
              <a key={p.name} className="glass card link" href={p.link} target="_blank" rel="noreferrer">
                <strong>{p.name} ↗</strong>
                <span className="muted small">{p.description}</span>
                <div className="tags">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                <ul className="hl">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              </a>
            ))}
          </div>
          <h3 className="sub">Latest on GitHub <span className="muted small">(live from api.github.com)</span></h3>
          <Repos user={profile.github} />
        </Section>

        <Section id="ai" kicker="AI features" title="Ask my resume">
          <p className="muted lead2">A chatbot backed by my own REST API and an LLM on Cloudflare Workers AI. It answers only from my resume data.</p>
          <AskResume name={profile.name} />
          <h3 className="sub">Job match analyzer</h3>
          <p className="muted lead2">Paste a job description. The API scores skill overlap, lists honest gaps, and the LLM writes the summary.</p>
          <JobMatch />
        </Section>

        <Section id="api" kicker="REST API" title="API lab">
          <p className="muted lead2">This page is a client of a real API I built. Send live requests, edit the bodies, and trigger validation errors.</p>
          <ApiLab />
        </Section>

        <Section id="stack" kicker="Architecture" title="How it's built & shipped">
          <Architecture />
        </Section>
      </main>

      <footer className="footer muted small">Built with React, Cloudflare Workers + Workers AI, and GitHub Actions.</footer>
    </>
  )
}
