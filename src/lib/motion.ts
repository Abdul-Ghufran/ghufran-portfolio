import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouch = () => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

let lenis: Lenis | null = null

export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function getLenis() {
  return lenis
}

export function scrollToTarget(target: string | number) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
    return
  }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** Scrambles text toward a final string, like a model sampling tokens. */
export function scrambleTo(el: HTMLElement, finalText: string, duration = 0.9) {
  const glyphs = 'abcdefghijklmnopqrstuvwxyz<>/{}[]=+*#01'
  const state = { p: 0 }
  return gsap.to(state, {
    p: 1,
    duration,
    ease: 'power2.out',
    onUpdate() {
      const revealed = Math.floor(state.p * finalText.length)
      let out = finalText.slice(0, revealed)
      for (let i = revealed; i < finalText.length; i++) {
        out += finalText[i] === ' ' ? ' ' : glyphs[(Math.random() * glyphs.length) | 0]
      }
      el.textContent = out
    },
  })
}

/** Shared state between the DOM and the WebGL core. */
export const coreState = {
  shape: 0,
  pointer: { x: 0, y: 0 },
  pulse: 0,
}
if (import.meta.env.DEV) (window as unknown as { __core: typeof coreState }).__core = coreState
