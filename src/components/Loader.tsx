import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'

const LOG = [
  'loading tokenizer ............ ok',
  'mounting weights  ghufran-2027.safetensors',
  'spawning agents   scout · analyst · critic',
  'warming kv cache  ............ ok',
  'compiling shaders  22,000 particles',
  'alignment check   passed',
]

export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const counter = root.current!.querySelector<HTMLElement>('.loader-count')!
      const lines = gsap.utils.toArray<HTMLElement>('.loader-log li')
      const bar = root.current!.querySelector<HTMLElement>('.loader-bar i')!
      const state = { n: 0 }
      const reduced = prefersReducedMotion()

      const tl = gsap.timeline({ onComplete: onDone })
      tl.to(state, {
        n: 100,
        duration: reduced ? 0.3 : 2.6,
        ease: 'power2.inOut',
        onUpdate() {
          const v = Math.round(state.n)
          counter.textContent = String(v).padStart(3, '0')
          // the counter physically expands as the model "loads"
          counter.style.fontVariationSettings = `'wdth' ${50 + v}, 'wght' ${300 + v * 5}`
          bar.style.transform = `scaleX(${state.n / 100})`
        },
      })
      tl.from(lines, { autoAlpha: 0, x: -12, stagger: 0.38, duration: 0.3, ease: 'power2.out' }, 0.1)
      tl.to('.loader-ready', { autoAlpha: 1, duration: 0.2 }, '>-0.1')
      tl.to('.loader-inner', { autoAlpha: 0, y: -30, duration: 0.45, ease: 'power3.in' }, '+=0.25')
      tl.to('.loader-panel.top', { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '<0.2')
      tl.to('.loader-panel.bottom', { yPercent: 100, duration: 0.9, ease: 'expo.inOut' }, '<')
      tl.set(root.current, { display: 'none' })
    },
    { scope: root },
  )

  return (
    <div className="loader" ref={root} role="status" aria-label="Loading portfolio">
      <div className="loader-panel top" />
      <div className="loader-panel bottom" />
      <div className="loader-inner">
        <ol className="loader-log">
          {LOG.map((l) => (
            <li key={l}>
              <span className="loader-caret">›</span> {l}
            </li>
          ))}
          <li className="loader-ready">
            <span className="loader-caret">›</span> ready. hello, visitor.
          </li>
        </ol>
        <div className="loader-count">000</div>
        <div className="loader-bar">
          <i />
        </div>
      </div>
    </div>
  )
}
