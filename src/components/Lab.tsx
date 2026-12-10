import { useRef, useState } from 'react'
import { gsap, useGSAP, coreState } from '../lib/motion'

/*
  A tiny in-browser imitation of the PromptoFlow planner. It reads the prompt,
  picks a trigger, steps and outputs with simple rules, "thinks" out loud,
  then lays the workflow out as nodes. No server, no model: it shows the idea.
*/

type Step = { kind: 'trigger' | 'ai' | 'action'; name: string; detail: string }

const RULES: { re: RegExp; step: Step }[] = [
  { re: /every (day|morning|night|week|hour)|daily|weekly|schedule/i, step: { kind: 'trigger', name: 'Schedule', detail: 'cron' } },
  { re: /form|sign ?up|lead/i, step: { kind: 'trigger', name: 'Form submitted', detail: 'webhook' } },
  { re: /email|gmail|inbox/i, step: { kind: 'trigger', name: 'New email', detail: 'Gmail' } },
  { re: /whatsapp|message|dm/i, step: { kind: 'trigger', name: 'New message', detail: 'WhatsApp' } },
  { re: /voice|call|audio|record/i, step: { kind: 'ai', name: 'Transcribe', detail: 'Whisper' } },
  { re: /summar|digest|tl;?dr/i, step: { kind: 'ai', name: 'Summarize', detail: 'LLM · small tier' } },
  { re: /classif|sort|categor|priorit|triage/i, step: { kind: 'ai', name: 'Classify', detail: 'LLM · JSON schema' } },
  { re: /enrich|research|find out|look ?up/i, step: { kind: 'ai', name: 'Enrich', detail: 'web search agent' } },
  { re: /reply|respond|draft|write/i, step: { kind: 'ai', name: 'Draft reply', detail: 'LLM · large tier' } },
  { re: /translat|urdu/i, step: { kind: 'ai', name: 'Translate', detail: 'LLM' } },
  { re: /slack/i, step: { kind: 'action', name: 'Post to Slack', detail: 'channel' } },
  { re: /sheet|spreadsheet|excel/i, step: { kind: 'action', name: 'Append row', detail: 'Google Sheets' } },
  { re: /crm|hubspot|notion/i, step: { kind: 'action', name: 'Update CRM', detail: 'record' } },
  { re: /calendar|meeting|book/i, step: { kind: 'action', name: 'Create event', detail: 'Calendar' } },
  { re: /send .*(email|mail)|email (me|them|the team)/i, step: { kind: 'action', name: 'Send email', detail: 'SMTP' } },
  { re: /whatsapp (me|them)|notify|alert/i, step: { kind: 'action', name: 'Notify', detail: 'WhatsApp' } },
]

const PRESETS = [
  'When someone fills my contact form, research the company and post a summary to Slack',
  'Every morning, summarize my unread emails and send me a digest on WhatsApp',
  'Transcribe voice notes, classify them by priority and append them to a sheet',
]

function plan(prompt: string): { steps: Step[]; thoughts: string[] } {
  // keep the steps in the order the user described them
  const found: Step[] = RULES.map((r) => ({ at: prompt.search(r.re), step: r.step }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((x) => x.step)
    .filter((s, i, arr) => arr.findIndex((o) => o.name === s.name) === i)
  let steps = [...found.filter((s) => s.kind === 'trigger').slice(0, 1), ...found.filter((s) => s.kind === 'ai'), ...found.filter((s) => s.kind === 'action')]
  const thoughts: string[] = []
  if (!steps.some((s) => s.kind === 'trigger')) {
    steps = [{ kind: 'trigger', name: 'Manual run', detail: 'button' }, ...steps]
    thoughts.push('no trigger mentioned → defaulting to a manual run')
  }
  if (!steps.some((s) => s.kind === 'ai')) {
    steps.splice(1, 0, { kind: 'ai', name: 'Understand', detail: 'LLM · small tier' })
    thoughts.push('adding an LLM step to interpret the input')
  }
  if (!steps.some((s) => s.kind === 'action')) {
    steps.push({ kind: 'action', name: 'Ask for destination', detail: 'clarification' })
    thoughts.push('output is unclear → would ask a follow-up question')
  }
  return {
    steps,
    thoughts: [
      `parsing intent (${prompt.split(/\s+/).length} tokens)`,
      `trigger: ${steps[0].name.toLowerCase()}`,
      ...thoughts,
      `routing: ${steps.filter((s) => s.kind === 'ai').length} model calls → cheapest tier that passes`,
      'validating node configs against schema ✓',
    ],
  }
}

export default function Lab() {
  const root = useRef<HTMLElement>(null)
  const [prompt, setPrompt] = useState(PRESETS[0])
  const [thoughts, setThoughts] = useState<string[]>([])
  const [steps, setSteps] = useState<Step[]>([])
  const [running, setRunning] = useState(false)

  useGSAP(
    () => {
      gsap.from('.lab-shell', {
        y: 80,
        autoAlpha: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.lab-shell', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  const run = async (text = prompt) => {
    if (running || !text.trim()) return
    setRunning(true)
    setSteps([])
    setThoughts([])
    coreState.pulse = 1.5
    const out = plan(text)
    for (const t of out.thoughts) {
      await new Promise((r) => setTimeout(r, 380))
      setThoughts((prev) => [...prev, t])
    }
    for (const s of out.steps) {
      await new Promise((r) => setTimeout(r, 260))
      setSteps((prev) => [...prev, s])
    }
    setRunning(false)
  }

  return (
    <section className="section lab" id="lab" ref={root} data-shape="4">
      <div className="lab-head">
        <h2 className="section-title">Lab</h2>
        <p className="section-sub">
          Describe an automation in plain words and watch it turn into a workflow. This is a small in-browser imitation of the planner I built for PromptoFlow, which does the same thing with real models, tools and voice.
        </p>
      </div>

      <div className="lab-shell">
        <form
          className="lab-input"
          onSubmit={(e) => {
            e.preventDefault()
            run()
          }}
        >
          <label htmlFor="lab-prompt" className="sr-only">
            Describe an automation
          </label>
          <textarea id="lab-prompt" rows={2} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          <button type="submit" className="btn" disabled={running}>
            {running ? 'Planning…' : 'Generate workflow'}
          </button>
        </form>
        <div className="lab-presets">
          {PRESETS.map((p) => (
            <button
              key={p}
              onClick={() => {
                setPrompt(p)
                run(p)
              }}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="lab-out">
          <ol className="lab-thoughts" aria-live="polite">
            {thoughts.length === 0 && <li className="lab-empty">The planner's reasoning will appear here.</li>}
            {thoughts.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
          <ol className="lab-flow" aria-label="Generated workflow">
            {steps.map((s, i) => (
              <li key={i} className={`lab-node is-${s.kind}`}>
                <span className="lab-node-kind">{s.kind === 'ai' ? 'AI step' : s.kind}</span>
                <strong>{s.name}</strong>
                <span className="lab-node-detail">{s.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
