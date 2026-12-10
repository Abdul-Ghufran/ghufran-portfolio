import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../data/profile'
import { gsap, useGSAP } from '../lib/motion'

const GAMES = [
  { name: 'GameBoy', what: 'An OOP console that boots into Snake, Wordle and Hangman, with profiles and high scores.' },
  { name: 'Xonix', what: 'Territory capture with an AVL tree, min-heap leaderboard and priority-queue matchmaking. No STL.' },
  { name: 'Plants vs Zombies', what: 'A full OOP remake, class hierarchy designed in UML first.' },
  { name: 'Centipede', what: 'Splitting segments, mushrooms, fleas, scorpions and spiders.' },
]

const CELL = 16
const COLS = 24
const ROWS = 18

/** A playable Snake inside the CRT: the same game my C++ GameBoy boots into. */
function Snake() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(0)
  const [state, setState] = useState<'idle' | 'play' | 'over'>('idle')
  const game = useRef({ snake: [{ x: 8, y: 9 }], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: { x: 15, y: 9 }, t: 0 })
  const best = useRef(Number(localStorage.getItem('ag-snake-best') ?? 0))

  const reset = useCallback(() => {
    game.current = { snake: [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: { x: 15, y: 9 }, t: 0 }
    setScore(0)
    setState('play')
    canvas.current?.focus()
  }, [])

  useEffect(() => {
    const c = canvas.current!
    const ctx = c.getContext('2d')!
    let raf = 0
    let last = 0
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      const g = game.current
      if (state === 'play' && now - last > 95) {
        last = now
        g.dir = g.next
        const head = { x: (g.snake[0].x + g.dir.x + COLS) % COLS, y: (g.snake[0].y + g.dir.y + ROWS) % ROWS }
        if (g.snake.some((s) => s.x === head.x && s.y === head.y)) {
          setState('over')
          const s = g.snake.length - 3
          if (s > best.current) {
            best.current = s
            localStorage.setItem('ag-snake-best', String(s))
          }
          return
        }
        g.snake.unshift(head)
        if (head.x === g.food.x && head.y === g.food.y) {
          setScore(g.snake.length - 3)
          do {
            g.food = { x: (Math.random() * COLS) | 0, y: (Math.random() * ROWS) | 0 }
          } while (g.snake.some((s) => s.x === g.food.x && s.y === g.food.y))
        } else g.snake.pop()
      }
      ctx.fillStyle = '#0a0f2c'
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.fillStyle = 'rgba(124,242,201,.06)'
      for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) ctx.fillRect(x * CELL + 7, y * CELL + 7, 2, 2)
      const pulse = 0.6 + Math.sin(now / 180) * 0.4
      ctx.fillStyle = `rgba(255,92,122,${pulse})`
      ctx.fillRect(g.food.x * CELL + 3, g.food.y * CELL + 3, CELL - 6, CELL - 6)
      g.snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? '#E6EAFF' : `rgba(124,242,201,${1 - i / (g.snake.length + 6)})`
        ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2)
      })
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [state])

  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, { x: number; y: number }> = {
      ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 },
    }
    const d = map[e.key]
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      if (state !== 'play') reset()
      return
    }
    if (!d) return
    e.preventDefault()
    const g = game.current
    if (d.x === -g.dir.x && d.y === -g.dir.y) return
    g.next = d
  }

  // swipe on touch screens
  const touch = useRef<{ x: number; y: number } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return
    const key = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'ArrowRight' : 'ArrowLeft') : dy > 0 ? 'ArrowDown' : 'ArrowUp'
    onKey({ key, preventDefault() {} } as React.KeyboardEvent)
  }

  return (
    <div className="crt" data-cursor="Play">
      <div className="crt-screen" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <canvas
          ref={canvas}
          width={COLS * CELL}
          height={ROWS * CELL}
          tabIndex={0}
          onKeyDown={onKey}
          aria-label="Snake game. Press Enter to start, arrow keys to move."
        />
        <div className="crt-hud">
          <span>Score {score}</span>
          <span>Best {best.current}</span>
        </div>
        {state !== 'play' && (
          <button className="crt-start" onClick={reset}>
            {state === 'over' ? `Game over · score ${score} · play again` : 'Insert coin to play Snake'}
          </button>
        )}
        <div className="crt-scan" aria-hidden="true" />
      </div>
      <p className="crt-hint">Arrow keys or WASD on desktop, swipe on mobile.</p>
    </div>
  )
}

export default function Arcade() {
  const root = useRef<HTMLDivElement>(null)
  const p = projects.find((x) => x.slug === 'arcade')!

  useGSAP(
    () => {
      gsap.from('.arcade-title span', {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      gsap.from('.cart', {
        x: 60,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.carts', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  return (
    <div className="arcade" ref={root} id="arcade">
      <div className="arcade-head">
        <h3 className="arcade-title" aria-label={p.name}>
          {'The C++ Arcade'.split(' ').map((w) => (
            <span className="mask" key={w}>
              <span>{w}</span>
            </span>
          ))}
        </h3>
        <p className="arcade-lede">{p.summary}</p>
      </div>
      <div className="arcade-grid">
        <Snake />
        <ol className="carts">
          {GAMES.map((g) => {
            const link = p.links.find((l) => l.label.startsWith(g.name))
            return (
              <li className="cart" key={g.name}>
                <a href={link?.href} target="_blank" rel="noreferrer" data-cursor="Code">
                  <span className="cart-name">{g.name}</span>
                  <span className="cart-what">{g.what}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
      <ul className="tags">
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  )
}
