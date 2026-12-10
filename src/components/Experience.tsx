import { useRef } from 'react'
import { experience } from '../data/profile'
import { gsap, useGSAP } from '../lib/motion'

export default function Experience() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.xp-progress',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.xp-list', start: 'top 60%', end: 'bottom 60%', scrub: true } },
      )
      gsap.utils.toArray<HTMLElement>('.xp-item').forEach((item) => {
        gsap.from(item.querySelectorAll('.xp-reveal'), {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.07,
          ease: 'expo.out',
          scrollTrigger: { trigger: item, start: 'top 75%' },
        })
        gsap.to(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 60%',
            end: 'bottom 60%',
            toggleClass: 'is-current',
          },
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="section xp" id="experience" ref={root} data-shape="2">
      <div className="xp-head">
        <h2 className="section-title">Experience</h2>
        <p className="section-sub">Three teams, three different problems: production agents, ML models and client automation.</p>
      </div>
      <ol className="xp-list">
        <span className="xp-rail" aria-hidden="true">
          <span className="xp-progress" />
        </span>
        {experience.map((x) => (
          <li className="xp-item" key={x.company}>
            <span className="xp-node" aria-hidden="true" />
            <p className="xp-period xp-reveal">
              {x.period} <span>{x.place}</span>
            </p>
            <h3 className="xp-reveal">
              {x.title}
              <span className="xp-company">{x.company}</span>
            </h3>
            <ul className="xp-points">
              {x.points.map((p) => (
                <li className="xp-reveal" key={p}>
                  {p}
                </li>
              ))}
            </ul>
            <ul className="tags xp-reveal" aria-label="Stack">
              {x.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
