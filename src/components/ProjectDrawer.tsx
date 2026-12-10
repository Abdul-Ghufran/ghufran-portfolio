import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../data/profile'
import { gsap, lockScroll } from '../lib/motion'
import { askAI } from '../lib/events'
import ProjectVisual from './ProjectVisual'

export default function ProjectDrawer() {
  const [project, setProject] = useState<Project | null>(null)
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onOpen = (e: Event) => {
      const p = projects.find((x) => x.slug === (e as CustomEvent<string>).detail)
      if (p) setProject(p)
    }
    window.addEventListener('open-project', onOpen)
    return () => window.removeEventListener('open-project', onOpen)
  }, [])

  useEffect(() => {
    if (!project) return
    lockScroll(true)
    panel.current?.scrollTo({ top: 0 })
    const tl = gsap.timeline()
    tl.fromTo('.drawer-backdrop', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
      .fromTo(panel.current, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.9, ease: 'expo.inOut' }, 0)
      .from('.drawer-anim', { y: 30, autoAlpha: 0, stagger: 0.05, duration: 0.7, ease: 'expo.out' }, 0.5)
    closeBtn.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project])

  const close = () => {
    gsap.to(panel.current, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.6,
      ease: 'expo.in',
      onComplete: () => {
        setProject(null)
        lockScroll(false)
      },
    })
    gsap.to('.drawer-backdrop', { autoAlpha: 0, duration: 0.5 })
  }

  if (!project) return null
  const p = project
  return (
    <div className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" style={{ ['--accent' as string]: p.accent }}>
      <div className="drawer-backdrop" onClick={close} />
      <div className="drawer-panel" ref={panel} data-lenis-prevent>
        <button className="drawer-close" onClick={close} ref={closeBtn} data-cursor="Close">
          Close
        </button>
        <div className="drawer-visual drawer-anim">
          <ProjectVisual type={p.visual} accent={p.accent} fit="meet" />
        </div>
        <div className="drawer-body">
          <p className="drawer-meta drawer-anim">
            {p.category} <span>{p.year}</span>
          </p>
          <h2 id="drawer-title" className="drawer-anim">
            {p.name}
          </h2>
          <p className="drawer-tagline drawer-anim">{p.tagline}</p>
          <p className="drawer-summary drawer-anim">{p.summary}</p>
          <h3 className="drawer-anim">What it does</h3>
          <ul className="drawer-highlights">
            {p.highlights.map((h) => (
              <li className="drawer-anim" key={h}>
                {h}
              </li>
            ))}
          </ul>
          <ul className="tags drawer-anim">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {p.note && <p className="drawer-note drawer-anim">{p.note}</p>}
          <div className="drawer-links drawer-anim">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn">
                {l.label}
              </a>
            ))}
            <button
              className="btn btn-ghost"
              onClick={() => {
                close()
                setTimeout(() => askAI(`Tell me more about ${p.name}`), 650)
              }}
            >
              Ask my AI about {p.name}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
