import { useRef } from 'react'
import { projects } from '../data/profile'
import { gsap, useGSAP, ScrollTrigger } from '../lib/motion'
import { openProject } from '../lib/events'
import ProjectVisual from './ProjectVisual'
import Arcade from './Arcade'

const ai = projects.filter((p) => p.category === 'AI systems')
const apps = projects.filter((p) => p.category === 'Apps')

export default function Work() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // desktop: the AI reel pins and scrolls sideways
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current!.querySelector<HTMLElement>('.reel-track')!
        const distance = () => track.scrollWidth - window.innerWidth + 48
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.reel',
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const bar = root.current?.querySelector<HTMLElement>('.reel-progress i')
              if (bar) bar.style.transform = `scaleX(${self.progress})`
            },
          },
        })
        // each panel's visual drifts against the scroll for depth
        gsap.utils.toArray<HTMLElement>('.reel-panel .reel-visual').forEach((v) => {
          gsap.fromTo(
            v.querySelector('.pv'),
            { xPercent: 3 },
            {
              xPercent: -3,
              ease: 'none',
              scrollTrigger: { trigger: v, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
        return () => ScrollTrigger.refresh()
      })

      gsap.from('.app-card', {
        y: 80,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.apps', start: 'top 75%' },
      })
    },
    { scope: root },
  )

  return (
    <section className="work" id="work" ref={root} data-shape="3">
      <div className="section work-intro">
        <h2 className="section-title">Selected work</h2>
        <p className="section-sub">
          Seven AI systems, four apps and a small arcade. Open any project for the full story.
        </p>
      </div>

      <div className="reel">
        <div className="reel-head">
          <h3>AI systems</h3>
          <span className="reel-progress" aria-hidden="true">
            <i />
          </span>
        </div>
        <div className="reel-track">
          {ai.map((p, i) => (
            <article className="reel-panel" key={p.slug} style={{ ['--accent' as string]: p.accent }}>
              <button className="reel-visual" onClick={() => openProject(p.slug)} data-cursor="Open" aria-label={`Open ${p.name}`}>
                <ProjectVisual type={p.visual} accent={p.accent} fit="meet" />
              </button>
              <div className="reel-copy">
                <p className="reel-index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}/{String(ai.length).padStart(2, '0')}
                </p>
                <h4>{p.name}</h4>
                <p className="reel-tagline">{p.tagline}</p>
                <ul className="tags">
                  {p.stack.slice(0, 5).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <button className="link-btn" onClick={() => openProject(p.slug)}>
                  Read the case study
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="section apps">
        <h3 className="apps-title">Apps</h3>
        <div className="apps-grid">
          {apps.map((p) => (
            <article className="app-card" key={p.slug} style={{ ['--accent' as string]: p.accent }}>
              <button className="app-visual" onClick={() => openProject(p.slug)} data-cursor="Open" aria-label={`Open ${p.name}`}>
                <ProjectVisual type={p.visual} accent={p.accent} />
              </button>
              <div className="app-copy">
                <h4>{p.name}</h4>
                <p>{p.tagline}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="section">
        <Arcade />
      </div>
    </section>
  )
}
