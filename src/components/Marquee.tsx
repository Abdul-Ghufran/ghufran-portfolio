import { useEffect, useRef } from 'react'
import { iconFor } from '../lib/icons'
import { prefersReducedMotion } from '../lib/motion'

const ROW = [
  'LangGraph', 'PyTorch', 'MCP', 'React', 'FastAPI', 'Hugging Face', 'NestJS', 'OpenCV', 'PostgreSQL', 'TypeScript',
  'Redis', 'Docker', 'Kotlin', 'C++', 'Three.js', 'TensorFlow', 'Supabase', 'Python', 'Ollama', 'GCP',
]

/** Infinite strip whose speed and skew follow scroll velocity. */
export default function Marquee() {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    let x = 0
    let v = 0
    let lastY = window.scrollY
    let raf = 0
    const el = track.current!
    const tick = () => {
      const y = window.scrollY
      const dv = y - lastY
      lastY = y
      v += (dv * 0.25 - v) * 0.1
      x -= 0.6 + Math.abs(v) * 0.9
      const half = el.scrollWidth / 2
      if (-x >= half) x += half
      el.style.transform = `translate3d(${x}px,0,0) skewX(${Math.max(-12, Math.min(12, -v * 0.6))}deg)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const items = [...ROW, ...ROW]
  return (
    <div className="marquee" aria-label="Tools I use most">
      <div className="marquee-track" ref={track}>
        {items.map((name, i) => {
          const Icon = iconFor[name]
          return (
            <span className="marquee-item" key={i} aria-hidden={i >= ROW.length}>
              {Icon && <Icon />}
              {name}
            </span>
          )
        })}
      </div>
    </div>
  )
}
