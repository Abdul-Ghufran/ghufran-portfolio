import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { scrollToTarget } from '../lib/motion'
import { askAI, openPalette } from '../lib/events'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#lab', label: 'Lab' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

function useClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timezone }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Nav() {
  const time = useClock()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 300)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    LINKS.forEach((l) => {
      const el = document.querySelector(l.href)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setOpen(false)
    scrollToTarget(href)
  }

  const isMac = typeof navigator !== 'undefined' && /Mac/.test(navigator.platform)

  return (
    <header className={`nav ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#top" className="nav-mark" onClick={(e) => go(e, '#top')} aria-label="Back to top">
        <span className="nav-mark-dot" />
        Ghufran
      </a>

      <nav className="nav-links" aria-label="Sections">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className={active === l.href ? 'is-active' : ''}>
            {l.label}
          </a>
        ))}
      </nav>

      <div className="nav-right">
        <span className="nav-time" title="Local time in Islamabad">
          {time} PKT
        </span>
        <button className="nav-k" onClick={openPalette} aria-label="Open command menu">
          <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
          <kbd>K</kbd>
        </button>
        <button className="nav-ask" onClick={() => askAI()}>
          <span className="nav-ask-orb" aria-hidden="true" />
          Ask AI
        </button>
        <button className="nav-burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>

      <div className="nav-sheet" hidden={!open}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
            {l.label}
          </a>
        ))}
      </div>
    </header>
  )
}
