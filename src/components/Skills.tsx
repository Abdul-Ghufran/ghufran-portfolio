import { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'
import { skills } from '../data/profile'
import { iconFor } from '../lib/icons'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'

const PIT = [
  'LangGraph', 'PyTorch', 'MCP', 'Python', 'TypeScript', 'React', 'FastAPI', 'NestJS', 'Hugging Face', 'OpenCV',
  'TensorFlow', 'PostgreSQL', 'Redis', 'Docker', 'Kotlin', 'C++', 'Node.js', 'MongoDB', 'Supabase', 'Firebase',
  'scikit-learn', 'Next.js', 'Three.js', 'Ollama', 'GCP', 'Make.com', 'Java', 'Pandas', 'LangChain', 'Vercel',
]

/** Skills as physical objects: they drop in when the section appears and can be thrown around. */
function SkillPit() {
  const box = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = box.current!
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStarted(true), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const el = box.current!
    const pills = Array.from(el.querySelectorAll<HTMLElement>('.pill'))
    const W = el.clientWidth
    const H = el.clientHeight

    if (prefersReducedMotion()) {
      el.classList.add('is-static')
      return
    }

    const engine = Matter.Engine.create({ gravity: { y: 1.1 } })
    const wall = { isStatic: true, render: { visible: false } }
    Matter.Composite.add(engine.world, [
      Matter.Bodies.rectangle(W / 2, H + 50, W * 2, 100, wall),
      Matter.Bodies.rectangle(-50, H / 2, 100, H * 4, wall),
      Matter.Bodies.rectangle(W + 50, H / 2, 100, H * 4, wall),
    ])

    const bodies = pills.map((p, i) => {
      const w = p.offsetWidth
      const h = p.offsetHeight
      const b = Matter.Bodies.rectangle(
        40 + Math.random() * (W - 80),
        -100 - i * 45,
        w,
        h,
        { chamfer: { radius: h / 2 }, restitution: 0.45, friction: 0.08, density: 0.002 },
      )
      Matter.Body.setAngle(b, (Math.random() - 0.5) * 0.8)
      return b
    })
    Matter.Composite.add(engine.world, bodies)

    const mouse = Matter.Mouse.create(el)
    // let the page keep scrolling with the wheel over the pit
    const m = mouse as unknown as { element: HTMLElement; mousewheel: EventListener }
    m.element.removeEventListener('wheel', m.mousewheel)
    m.element.removeEventListener('mousewheel', m.mousewheel)
    m.element.removeEventListener('DOMMouseScroll', m.mousewheel)
    const mc = Matter.MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } })
    Matter.Composite.add(engine.world, mc)

    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      Matter.Engine.update(engine, Math.min(now - last, 32))
      last = now
      bodies.forEach((b, i) => {
        const p = pills[i]
        p.style.transform = `translate(${b.position.x - p.offsetWidth / 2}px, ${b.position.y - p.offsetHeight / 2}px) rotate(${b.angle}rad)`
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    el.classList.add('is-live')
    return () => {
      cancelAnimationFrame(raf)
      Matter.Engine.clear(engine)
      Matter.Mouse.clearSourceEvents(mouse)
    }
  }, [started])

  return (
    <div className="pit" ref={box} data-cursor="Throw" aria-label="My most used tools, as draggable objects">
      {PIT.map((name) => {
        const Icon = iconFor[name]
        return (
          <span className="pill" key={name}>
            {Icon && <Icon aria-hidden="true" />}
            {name}
          </span>
        )
      })}
      <p className="pit-hint">Drag and throw them.</p>
    </div>
  )
}

export default function Skills() {
  const root = useRef<HTMLElement>(null)
  const total = skills.reduce((n, g) => n + g.items.length, 0)

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.skill-group').forEach((g) => {
        gsap.from(g.querySelectorAll('li'), {
          autoAlpha: 0,
          y: 14,
          duration: 0.5,
          stagger: 0.015,
          ease: 'power2.out',
          scrollTrigger: { trigger: g, start: 'top 85%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="section skills" id="skills" ref={root} data-shape="4">
      <div className="skills-head">
        <h2 className="section-title">Skills</h2>
        <p className="section-sub">{total} tools and techniques I have used in real projects, not just tutorials.</p>
      </div>
      <SkillPit />
      <div className="skill-groups">
        {skills.map((g) => (
          <div className="skill-group" key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((s) => {
                const Icon = iconFor[s]
                return (
                  <li key={s}>
                    {Icon && <Icon aria-hidden="true" />}
                    {s}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
