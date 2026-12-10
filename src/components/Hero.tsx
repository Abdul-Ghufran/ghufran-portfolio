import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { gsap, useGSAP, scrambleTo, isTouch, prefersReducedMotion } from '../lib/motion'
import { askAI } from '../lib/events'

const SUGGESTIONS = [
  'What did you build at PromptoFlow?',
  'How does GigBid stop prompt injection?',
  'Which models have you fine-tuned?',
  'Are you open to internships?',
]

/** Each letter widens and thickens as the cursor gets close: variable-font "pressure". */
function PressureWord({ word, className }: { word: string; className: string }) {
  return (
    <span className={`hero-word ${className}`} aria-hidden="true">
      {word.split('').map((ch, i) => (
        <span className="hero-char" key={i}>
          <span className="hero-char-inner">{ch}</span>
        </span>
      ))}
    </span>
  )
}

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const roleRef = useRef<HTMLSpanElement>(null)
  const [suggestion, setSuggestion] = useState(0)
  const [value, setValue] = useState('')

  // entrance, once the loader has finished
  useGSAP(
    () => {
      if (!ready) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero-char-inner', { yPercent: 115, rotate: 8, duration: 1.4, stagger: 0.045 })
        .from('.hero-fade', { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08 }, '-=1.0')
    },
    { scope: root, dependencies: [ready] },
  )

  // cursor pressure on the name
  useEffect(() => {
    if (isTouch() || prefersReducedMotion()) return
    const chars = Array.from(root.current!.querySelectorAll<HTMLElement>('.hero-char'))
    let mx = -9999
    let my = -9999
    let raf = 0
    const onMove = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
    }
    const tick = () => {
      for (const c of chars) {
        const r = c.getBoundingClientRect()
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2))
        const k = Math.max(0, 1 - d / 420)
        const target = 70 + k * 80
        const prev = Number(c.dataset.w ?? 70)
        const w = prev + (target - prev) * 0.14
        c.dataset.w = String(w)
        c.style.fontVariationSettings = `'wdth' ${w.toFixed(1)}, 'wght' ${(430 + k * 470).toFixed(0)}`
      }
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  // rotating role, written like a model sampling tokens
  useEffect(() => {
    if (!ready) return
    let i = 0
    const id = window.setInterval(() => {
      i = (i + 1) % profile.roles.length
      if (roleRef.current) scrambleTo(roleRef.current, profile.roles[i])
    }, 2600)
    return () => window.clearInterval(id)
  }, [ready])

  useEffect(() => {
    const id = window.setInterval(() => setSuggestion((s) => (s + 1) % SUGGESTIONS.length), 3800)
    return () => window.clearInterval(id)
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    askAI(value.trim() || SUGGESTIONS[suggestion])
    setValue('')
  }

  return (
    <section className="hero" id="top" ref={root} data-shape="0">
      <h1 className="hero-name" aria-label={profile.name}>
        <PressureWord word={profile.first} className="first" />
        <PressureWord word={profile.last} className="last" />
      </h1>

      <div className="hero-body">
        <p className="hero-lede hero-fade">
          I build <span className="hero-role" ref={roleRef}>{profile.roles[0]}</span>
          <br />
          and the software around them that people actually use.
        </p>

        <form className="hero-prompt hero-fade" onSubmit={submit} data-cursor="Ask">
          <span className="hero-prompt-orb" aria-hidden="true" />
          <label className="sr-only" htmlFor="hero-ask">
            Ask my AI assistant a question about me
          </label>
          <input
            id="hero-ask"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={SUGGESTIONS[suggestion]}
            autoComplete="off"
          />
          <button type="submit">Ask my AI</button>
        </form>

        <div className="hero-meta hero-fade">
          <span className="status-dot" aria-hidden="true" />
          <span>Open to AI/ML, full-stack and automation roles</span>
          <span className="hero-meta-sep" aria-hidden="true" />
          <span>{profile.location}</span>
        </div>
      </div>

      <a className="hero-scroll hero-fade" href="#about" aria-label="Scroll to about">
        <span className="hero-scroll-line" />
        Scroll
      </a>
    </section>
  )
}
