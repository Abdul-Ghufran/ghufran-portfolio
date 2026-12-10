import { lazy, Suspense, useEffect, useState } from 'react'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Experience from './components/Experience'
import Work from './components/Work'
import Lab from './components/Lab'
import Skills from './components/Skills'
import Contact, { Certifications } from './components/Contact'
import ProjectDrawer from './components/ProjectDrawer'
import ChatAssistant from './components/ChatAssistant'
import CommandPalette from './components/CommandPalette'
import { ScrollTrigger, startSmoothScroll, coreState, lockScroll } from './lib/motion'

const CoreScene = lazy(() => import('./components/CoreScene'))

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    startSmoothScroll()
    lockScroll(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    lockScroll(false)
    // each section tells the particle core which shape to become
    const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-shape]')).map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => {
          if (self.isActive) coreState.shape = Number(el.dataset.shape)
        },
      }),
    )
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      triggers.forEach((t) => t.kill())
      window.removeEventListener('load', refresh)
    }
  }, [ready])

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Suspense fallback={null}>
        <CoreScene />
      </Suspense>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Experience />
        <Work />
        <Lab />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <ProjectDrawer />
      <ChatAssistant />
      <CommandPalette />
    </>
  )
}
