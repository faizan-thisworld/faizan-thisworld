import { useEffect, useState } from 'react'
import { resume as fallback } from '../shared/resume.js'
import { request } from './api.js'

// Renders instantly from bundled data, then upgrades to the live API
export function useResume() {
  const [resume, setResume] = useState(fallback)
  const [status, setStatus] = useState({ state: 'loading' })
  useEffect(() => {
    let alive = true
    request('/api/resume')
      .then((r) => {
        if (!alive) return
        if (r.ok && r.data?.profile) { setResume(r.data); setStatus({ state: 'live', ms: r.ms }) }
        else setStatus({ state: 'offline' })
      })
      .catch(() => alive && setStatus({ state: 'offline' }))
    return () => { alive = false }
  }, [])
  return { resume, status }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { const s = localStorage.getItem('theme'); if (s) return s } catch { /* ignore */ }
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* ignore */ }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function useTyping(words) {
  const [text, setText] = useState('')
  const key = words.join('|')
  useEffect(() => {
    let i = 0, j = 0, del = false, t
    const tick = () => {
      const w = words[i]
      j += del ? -1 : 1
      setText(w.slice(0, j))
      let d = del ? 35 : 70
      if (!del && j === w.length) { del = true; d = 1400 }
      else if (del && j === 0) { del = false; i = (i + 1) % words.length; d = 300 }
      t = setTimeout(tick, d)
    }
    t = setTimeout(tick, 300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return text
}
