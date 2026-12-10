import { useEffect, useMemo, useRef, useState } from 'react'
import { projects, profile } from '../data/profile'
import { scrollToTarget, lockScroll } from '../lib/motion'
import { askAI, openProject } from '../lib/events'

type Cmd = { label: string; group: string; run: () => void }

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  const commands: Cmd[] = useMemo(
    () => [
      ...['About', 'Experience', 'Work', 'Lab', 'Skills', 'Contact'].map((s) => ({
        label: `Go to ${s}`,
        group: 'Navigate',
        run: () => scrollToTarget('#' + s.toLowerCase()),
      })),
      ...projects.map((p) => ({ label: p.name, group: 'Projects', run: () => openProject(p.slug) })),
      { label: 'Copy email address', group: 'Actions', run: () => navigator.clipboard?.writeText(profile.email) },
      { label: 'Download résumé', group: 'Actions', run: () => window.open(profile.resume, '_blank') },
      { label: 'Open GitHub', group: 'Actions', run: () => window.open(profile.github, '_blank') },
      { label: 'Open LinkedIn', group: 'Actions', run: () => window.open(profile.linkedin, '_blank') },
      { label: 'Play Snake', group: 'Actions', run: () => scrollToTarget('#arcade') },
    ],
    [],
  )

  const results = useMemo(() => {
    const s = q.toLowerCase().trim()
    const list = s ? commands.filter((c) => c.label.toLowerCase().includes(s) || c.group.toLowerCase().includes(s)) : commands
    if (s) list.push({ label: `Ask AI: “${q.trim()}”`, group: 'AI', run: () => askAI(q.trim()) })
    return list
  }, [q, commands])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-palette', onOpen)
    }
  }, [])

  useEffect(() => {
    lockScroll(open)
    if (open) {
      setQ('')
      setIdx(0)
      setTimeout(() => input.current?.focus(), 30)
    }
  }, [open])

  const choose = (c: Cmd) => {
    setOpen(false)
    setTimeout(c.run, 50)
  }

  if (!open) return null
  return (
    <div className="palette" role="dialog" aria-modal="true" aria-label="Command menu" onClick={() => setOpen(false)}>
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setIdx(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setIdx((i) => Math.min(i + 1, results.length - 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setIdx((i) => Math.max(i - 1, 0))
            } else if (e.key === 'Enter' && results[idx]) choose(results[idx])
            else if (e.key === 'Escape') setOpen(false)
          }}
          placeholder="Jump to a section, open a project, or ask the AI"
          aria-label="Search commands"
        />
        <ul className="palette-list" role="listbox">
          {results.map((c, i) => (
            <li key={c.group + c.label} role="option" aria-selected={i === idx}>
              <button className={i === idx ? 'is-active' : ''} onMouseEnter={() => setIdx(i)} onClick={() => choose(c)}>
                <span>{c.label}</span>
                <small>{c.group}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
