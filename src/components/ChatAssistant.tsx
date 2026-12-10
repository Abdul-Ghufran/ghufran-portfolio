import { useEffect, useRef, useState } from 'react'
import { localAnswer } from '../lib/knowledge'
import { gsap, coreState } from '../lib/motion'

type Msg = { role: 'user' | 'assistant'; content: string }

const STARTERS = ['What is BadmintonIQ?', 'Tell me about his PromptoFlow work', 'What is his AI stack?', 'How can I contact him?']

async function* streamAnswer(history: Msg[]): AsyncGenerator<string> {
  // 1) try the real model behind /api/chat
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history }),
    })
    if (res.ok && res.body && res.headers.get('content-type')?.includes('text/plain')) {
      const reader = res.body.getReader()
      const dec = new TextDecoder()
      let any = false
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        const t = dec.decode(value, { stream: true })
        if (t) {
          any = true
          yield t
        }
      }
      if (any) return
    }
  } catch {
    /* fall through to the local assistant */
  }
  // 2) offline: retrieve from the portfolio and "stream" it word by word
  const text = localAnswer(history[history.length - 1].content)
  await new Promise((r) => setTimeout(r, 450))
  for (const w of text.split(/(\s+)/)) {
    await new Promise((r) => setTimeout(r, 14 + Math.random() * 22))
    yield w
  }
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const pending = useRef<string | null>(null)

  const send = async (text: string) => {
    const q = text.trim()
    if (!q || busy) return
    setInput('')
    const history: Msg[] = [...msgs, { role: 'user', content: q }]
    setMsgs([...history, { role: 'assistant', content: '' }])
    setBusy(true)
    coreState.pulse = 1
    let acc = ''
    for await (const t of streamAnswer(history)) {
      acc += t
      setMsgs([...history, { role: 'assistant', content: acc }])
    }
    setBusy(false)
  }

  useEffect(() => {
    const onAsk = (e: Event) => {
      const q = (e as CustomEvent<string>).detail
      setOpen(true)
      if (q) pending.current = q
    }
    window.addEventListener('ask-ai', onAsk)
    return () => window.removeEventListener('ask-ai', onAsk)
  }, [])

  useEffect(() => {
    if (!open) return
    gsap.fromTo(panel.current, { autoAlpha: 0, y: 30, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: 'expo.out' })
    setTimeout(() => inputRef.current?.focus(), 100)
    if (pending.current) {
      const q = pending.current
      pending.current = null
      send(q)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // a question asked while already open
  useEffect(() => {
    if (open && pending.current && !busy) {
      const q = pending.current
      pending.current = null
      send(q)
    }
  })

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight })
  }, [msgs])

  return (
    <>
      <button className={`orb-btn ${open ? 'is-hidden' : ''}`} onClick={() => setOpen(true)} aria-label="Ask my AI assistant" data-cursor="Ask">
        <span className="orb" aria-hidden="true" />
        <span className="orb-label">Ask my AI</span>
      </button>

      {open && (
        <div className="chat" ref={panel} role="dialog" aria-label="AI assistant" data-lenis-prevent>
          <header className="chat-head">
            <span className="orb small" aria-hidden="true" />
            <div>
              <strong>Ghufran's assistant</strong>
              <span>Answers from his portfolio and résumé</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close assistant">
              Close
            </button>
          </header>

          <div className="chat-list" ref={list} aria-live="polite">
            {msgs.length === 0 && (
              <div className="chat-empty">
                <p>Ask anything about Ghufran's work, skills or availability.</p>
                <div className="chat-starters">
                  {STARTERS.map((s) => (
                    <button key={s} onClick={() => send(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {msgs.map((m, i) => (
              <div key={i} className={`chat-msg is-${m.role}`}>
                {m.content || (
                  <span className="chat-thinking" aria-label="Thinking">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </div>
            ))}
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            <label htmlFor="chat-q" className="sr-only">
              Your question
            </label>
            <input id="chat-q" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question" autoComplete="off" />
            <button type="submit" disabled={busy || !input.trim()}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  )
}
