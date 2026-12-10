import { useRef } from 'react'
import { profile } from '../data/profile'
import { gsap, useGSAP } from '../lib/motion'

export default function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // words light up as they pass the reading line, like tokens being attended to
      const words = gsap.utils.toArray<HTMLElement>('.about-word')
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: { trigger: '.about-text', start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
        },
      )
      gsap.utils.toArray<HTMLElement>('.fact-k').forEach((el) => {
        const raw = el.dataset.value ?? ''
        const num = parseFloat(raw.replace(/[^0-9.]/g, ''))
        if (isNaN(num)) return
        const prefix = raw.match(/^[^0-9]*/)?.[0] ?? ''
        const suffix = raw.match(/[^0-9.]*$/)?.[0] ?? ''
        const o = { v: 0 }
        gsap.to(o, {
          v: num,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => (el.textContent = prefix + Math.round(o.v) + suffix),
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="section about" id="about" ref={root} data-shape="1">
      <h2 className="section-title">About</h2>
      <div className="about-text">
        {profile.about.map((p, i) => (
          <p key={i}>
            {p.split(' ').map((w, j) => (
              <span className="about-word" key={j}>
                {w}{' '}
              </span>
            ))}
          </p>
        ))}
      </div>

      <dl className="facts">
        {profile.facts.map((f) => (
          <div className="fact" key={f.v}>
            <dt className="fact-k" data-value={f.k}>
              {f.k}
            </dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
