import { useEffect, useRef } from 'react'
import { gsap, isTouch, coreState } from '../lib/motion'

/** A two-part cursor. The ring grows and shows a label over anything with data-cursor. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const onMoveCore = (e: PointerEvent) => {
      coreState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      coreState.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    const onDown = () => (coreState.pulse = 1.2)
    window.addEventListener('pointermove', onMoveCore)
    window.addEventListener('pointerdown', onDown)
    if (isTouch()) {
      return () => {
        window.removeEventListener('pointermove', onMoveCore)
        window.removeEventListener('pointerdown', onDown)
      }
    }

    document.documentElement.classList.add('has-cursor')
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.08 })
    const yd = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const yr = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })

    const onMove = (e: PointerEvent) => {
      xd(e.clientX)
      yd(e.clientY)
      xr(e.clientX)
      yr(e.clientY)
    }
    const onOver = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor], input, textarea')
      const r = ring.current!
      if (!t) {
        r.dataset.state = ''
        label.current!.textContent = ''
        return
      }
      if (t.matches('input, textarea')) {
        r.dataset.state = 'text'
        label.current!.textContent = ''
        return
      }
      const text = t.dataset.cursor
      r.dataset.state = text ? 'label' : 'hover'
      label.current!.textContent = text ?? ''
    }
    const onLeave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 })
    const onEnter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 })

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerover', onOver)
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('pointerenter', onEnter)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMoveCore)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('pointerenter', onEnter)
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true">
        <span ref={label} />
      </div>
    </>
  )
}
