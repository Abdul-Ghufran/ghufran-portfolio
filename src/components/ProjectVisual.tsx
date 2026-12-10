import { createContext, useContext } from 'react'
import type { Visual } from '../data/profile'

/*
  Every project gets its own animated illustration, drawn in SVG and driven by CSS,
  so the visuals explain what the project does rather than decorate it.
*/

type P = { accent: string }

const ink = '#0C1233'
const line = 'rgba(230,234,255,.18)'
const txt = 'rgba(230,234,255,.82)'
const dim = 'rgba(230,234,255,.45)'

const FitCtx = createContext<'slice' | 'meet'>('slice')

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  const fit = useContext(FitCtx)
  return (
    <svg className="pv" viewBox="0 0 600 420" role="img" aria-label={label} preserveAspectRatio={`xMidYMid ${fit}`}>
      <rect width="600" height="420" fill={ink} />
      <pattern id="pv-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M24 0H0V24" fill="none" stroke="rgba(230,234,255,.05)" />
      </pattern>
      <rect width="600" height="420" fill="url(#pv-grid)" />
      {children}
    </svg>
  )
}

function Node({ x, y, w = 110, label, accent, sub, delay = 0 }: { x: number; y: number; w?: number; label: string; accent: string; sub?: string; delay?: number }) {
  return (
    <g className="pv-node" style={{ animationDelay: `${delay}s` }} transform={`translate(${x} ${y})`}>
      <rect width={w} height={sub ? 46 : 34} rx="9" fill="#141B45" stroke={accent} strokeOpacity=".55" />
      <circle cx="14" cy="17" r="4" fill={accent} />
      <text x="26" y="21.5" fontSize="12.5" fill={txt} fontFamily="Instrument Sans Variable">
        {label}
      </text>
      {sub && (
        <text x="26" y="37" fontSize="10" fill={dim} fontFamily="JetBrains Mono Variable">
          {sub}
        </text>
      )}
    </g>
  )
}

function Edge({ d, accent, dur = 2.4, delay = 0, id }: { d: string; accent: string; dur?: number; delay?: number; id: string }) {
  return (
    <g>
      <path id={id} d={d} fill="none" stroke={line} strokeWidth="1.5" />
      <circle r="4" fill={accent}>
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
          <mpath href={`#${id}`} />
        </animateMotion>
      </circle>
    </g>
  )
}

function Workflow({ accent }: P) {
  return (
    <Frame label="A spoken prompt becoming an automation workflow of connected nodes">
      <g transform="translate(40 40)">
        <rect width="520" height="44" rx="22" fill="#141B45" stroke={line} />
        <circle cx="24" cy="22" r="9" fill={accent} className="pv-pulse" />
        <text x="44" y="27" fontSize="14" fill={txt} fontFamily="Instrument Sans Variable" className="pv-type">
          “Every morning, summarize new leads and post them to Slack”
        </text>
      </g>
      <Edge id="wf1" d="M150 197 C 190 197, 190 197, 230 197" accent={accent} />
      <Edge id="wf2" d="M340 197 C 380 197, 370 150, 410 150" accent={accent} delay={0.6} />
      <Edge id="wf3" d="M340 197 C 380 197, 370 250, 410 250" accent={accent} delay={1.1} />
      <Edge id="wf4" d="M90 215 C 90 290, 200 320, 250 320" accent={accent} delay={0.3} dur={3} />
      <Node x={40} y={180} label="Schedule" sub="cron 08:00" accent={accent} delay={0.1} />
      <Node x={230} y={180} label="LLM router" sub="tier: small" accent={accent} delay={0.3} />
      <Node x={410} y={133} w={130} label="Summarize" sub="llama · cached" accent={accent} delay={0.5} />
      <Node x={410} y={233} w={130} label="Slack" sub="#sales-leads" accent={accent} delay={0.7} />
      <Node x={250} y={302} w={130} label="CRM leads" sub="postgres" accent={accent} delay={0.9} />
      <text x="40" y="395" fontSize="11" fill={dim} fontFamily="JetBrains Mono Variable">
        5 nodes configured · schema valid · cost −60%
      </text>
    </Frame>
  )
}

function Agents({ accent }: P) {
  const agents = [
    { x: 40, y: 182, l: 'Scout' },
    { x: 190, y: 92, l: 'Job analyst' },
    { x: 190, y: 182, l: 'Risk assessor' },
    { x: 190, y: 272, l: 'Fit matcher' },
    { x: 350, y: 182, l: 'Writer' },
    { x: 470, y: 120, l: 'Critic' },
    { x: 470, y: 244, l: 'Guard' },
  ]
  return (
    <Frame label="GigBid agent graph: scout, three parallel analysts, writer, critic loop and compliance guard">
      <Edge id="ag1" d="M150 199 C 170 199, 170 109, 190 109" accent={accent} />
      <Edge id="ag2" d="M150 199 L 190 199" accent={accent} delay={0.2} />
      <Edge id="ag3" d="M150 199 C 170 199, 170 289, 190 289" accent={accent} delay={0.4} />
      <Edge id="ag4" d="M300 109 C 325 109, 325 199, 350 199" accent={accent} delay={1} />
      <Edge id="ag5" d="M300 289 C 325 289, 325 199, 350 199" accent={accent} delay={1.2} />
      <Edge id="ag6" d="M460 199 C 470 199, 460 137, 470 137" accent={accent} delay={1.6} />
      <Edge id="ag7" d="M525 154 C 560 180, 560 220, 525 244" accent={accent} delay={2} dur={1.8} />
      {agents.map((a, i) => (
        <Node key={a.l} x={a.x} y={a.y} w={a.l.length > 8 ? 110 : 96} label={a.l} accent={accent} delay={i * 0.18} />
      ))}
      <g transform="translate(370 330)" className="pv-approve">
        <rect width="180" height="40" rx="20" fill={accent} />
        <text x="90" y="25" textAnchor="middle" fontSize="13" fill={ink} fontWeight="600" fontFamily="Instrument Sans Variable">
          Approve proposal
        </text>
      </g>
      <text x="40" y="395" fontSize="11" fill={dim} fontFamily="JetBrains Mono Variable">
        injection flag: none · claims verified 7/7
      </text>
    </Frame>
  )
}

function Clinic({ accent }: P) {
  return (
    <Frame label="Doctor and patient agents in conversation with a heart-rate trace">
      <path className="pv-ecg" d="M0 330 H180 l14 -40 l14 80 l14 -110 l14 90 l12 -20 H600" fill="none" stroke={accent} strokeWidth="2.5" />
      {[
        { who: 'Doctor agent', t: 'When did the chest pain start?', x: 40, y: 50, me: true },
        { who: 'Patient agent', t: 'Two days ago, worse when I climb stairs.', x: 200, y: 120, me: false },
        { who: 'Doctor agent', t: 'Ordering ECG and troponin.', x: 40, y: 190, me: true },
      ].map((m, i) => (
        <g key={i} className="pv-bubble" style={{ animationDelay: `${i * 0.9}s` }} transform={`translate(${m.x} ${m.y})`}>
          <rect width="330" height="52" rx="14" fill={m.me ? '#141B45' : accent} fillOpacity={m.me ? 1 : 0.18} stroke={m.me ? line : accent} />
          <text x="16" y="20" fontSize="10.5" fill={dim} fontFamily="JetBrains Mono Variable">
            {m.who}
          </text>
          <text x="16" y="39" fontSize="13.5" fill={txt} fontFamily="Instrument Sans Variable">
            {m.t}
          </text>
        </g>
      ))}
      <text x="40" y="395" fontSize="11" fill={dim} fontFamily="JetBrains Mono Variable">
        MedQA · accuracy with 95% CI · safety review on
      </text>
    </Frame>
  )
}

function Quiz({ accent }: P) {
  const opts = ['Photosynthesis needs sunlight', 'Roots absorb sunlight', 'Leaves store water only', 'Plants do not need CO₂']
  return (
    <Frame label="A passage turned into a multiple choice question with the right answer highlighted">
      <g transform="translate(40 40)">
        {[0, 1, 2].map((r) => (
          <rect key={r} y={r * 16} width={r === 2 ? 300 : 520} height="8" rx="4" fill="rgba(230,234,255,.1)" />
        ))}
        <rect x="120" y="16" width="150" height="8" rx="4" fill={accent} className="pv-highlight" />
      </g>
      <text x="40" y="125" fontSize="16" fill={txt} fontFamily="Instrument Sans Variable">
        Q. What does the passage say plants need?
      </text>
      {opts.map((o, i) => (
        <g key={o} transform={`translate(40 ${145 + i * 52})`} className={i === 0 ? 'pv-correct' : ''}>
          <rect width="420" height="40" rx="10" fill="#141B45" stroke={i === 0 ? accent : line} />
          <text x="16" y="25" fontSize="13" fill={txt} fontFamily="Instrument Sans Variable">
            {String.fromCharCode(65 + i)}. {o}
          </text>
        </g>
      ))}
      <g transform="translate(480 160)">
        <rect width="80" height="150" rx="10" fill="#141B45" stroke={line} />
        {[0.8, 0.55, 0.3].map((h, i) => (
          <rect key={i} className="pv-bar" style={{ animationDelay: `${i * 0.2}s` }} x={12 + i * 22} y={140 - h * 120} width="14" height={h * 120} rx="3" fill={accent} fillOpacity={1 - i * 0.25} />
        ))}
      </g>
    </Frame>
  )
}

function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <Frame label={label}>
      <g transform="translate(205 24)">
        <rect width="190" height="372" rx="30" fill="#05071A" stroke="rgba(230,234,255,.25)" strokeWidth="2" />
        <rect x="70" y="12" width="50" height="8" rx="4" fill="rgba(230,234,255,.15)" />
        {children}
      </g>
    </Frame>
  )
}

function PhoneSocial({ accent }: P) {
  return (
    <Phone label="Socially app feed with stories and a liked post">
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={30 + i * 44} cy="52" r="15" fill="none" stroke={accent} strokeWidth="2.5" />
      ))}
      <rect x="14" y="80" width="162" height="170" rx="12" fill={`url(#soc-g)`} />
      <defs>
        <linearGradient id="soc-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity=".55" />
          <stop offset="1" stopColor="#3D4BFF" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <path className="pv-heart" d="M95 175 l-18 -18 a11 11 0 0 1 18 -12 a11 11 0 0 1 18 12z" fill="#fff" />
      <circle cx="28" cy="270" r="8" fill={accent} />
      <rect x="44" y="265" width="80" height="8" rx="4" fill="rgba(230,234,255,.4)" />
      <rect x="14" y="290" width="150" height="7" rx="3.5" fill="rgba(230,234,255,.15)" />
      <rect x="14" y="304" width="110" height="7" rx="3.5" fill="rgba(230,234,255,.15)" />
      <g className="pv-toast">
        <rect x="14" y="326" width="162" height="32" rx="10" fill="#141B45" stroke={accent} strokeOpacity=".6" />
        <text x="26" y="346" fontSize="10.5" fill={txt} fontFamily="Instrument Sans Variable">
          sara liked your post
        </text>
      </g>
    </Phone>
  )
}

function PhonePill({ accent }: P) {
  const doses = [
    { t: '08:00', n: 'Metformin 500mg', done: true },
    { t: '14:00', n: 'Vitamin D', done: true },
    { t: '21:00', n: 'Atorvastatin', done: false },
  ]
  return (
    <Phone label="PillPal schedule with a reminder notification">
      <g className="pv-toast">
        <rect x="12" y="34" width="166" height="48" rx="12" fill={accent} fillOpacity=".2" stroke={accent} />
        <text x="24" y="54" fontSize="10" fill={dim} fontFamily="JetBrains Mono Variable">
          PillPal · now
        </text>
        <text x="24" y="71" fontSize="12" fill={txt} fontFamily="Instrument Sans Variable">
          Time for Atorvastatin
        </text>
      </g>
      <text x="16" y="112" fontSize="16" fill={txt} fontFamily="Anybody Variable" fontWeight="700">
        Today
      </text>
      {doses.map((d, i) => (
        <g key={d.t} transform={`translate(12 ${128 + i * 66})`}>
          <rect width="166" height="54" rx="12" fill="#141B45" stroke={line} />
          <rect x="12" y="16" width="26" height="12" rx="6" fill={accent} transform="rotate(-30 25 22)" />
          <text x="50" y="23" fontSize="12" fill={txt} fontFamily="Instrument Sans Variable">
            {d.n}
          </text>
          <text x="50" y="40" fontSize="10" fill={dim} fontFamily="JetBrains Mono Variable">
            {d.t}
          </text>
          <circle cx="150" cy="27" r="8" fill={d.done ? accent : 'none'} stroke={accent} />
        </g>
      ))}
    </Phone>
  )
}

function Window({ children, label, title }: { children: React.ReactNode; label: string; title: string }) {
  return (
    <Frame label={label}>
      <g transform="translate(40 34)">
        <rect width="520" height="352" rx="14" fill="#0F1640" stroke="rgba(230,234,255,.2)" />
        <circle cx="20" cy="18" r="5" fill="#FF6B6B" />
        <circle cx="36" cy="18" r="5" fill="#FFD93D" />
        <circle cx="52" cy="18" r="5" fill="#6BCB77" />
        <text x="260" y="22" textAnchor="middle" fontSize="11" fill={dim} fontFamily="Instrument Sans Variable">
          {title}
        </text>
        <line x1="0" y1="36" x2="520" y2="36" stroke={line} />
        {children}
      </g>
    </Frame>
  )
}

function Gym({ accent }: P) {
  const bars = [0.4, 0.55, 0.5, 0.7, 0.65, 0.85, 0.95]
  return (
    <Window label="Gym management dashboard with attendance chart and member list" title="Gym & Fitness Tracker">
      <text x="24" y="70" fontSize="13" fill={dim} fontFamily="Instrument Sans Variable">
        Weekly check-ins
      </text>
      {bars.map((h, i) => (
        <rect key={i} className="pv-bar" style={{ animationDelay: `${i * 0.1}s` }} x={24 + i * 36} y={250 - h * 150} width="24" height={h * 150} rx="5" fill={accent} fillOpacity={0.35 + h * 0.6} />
      ))}
      {['Ali R.  Premium', 'Hina K.  Monthly', 'Omar S.  Annual', 'Zara M.  Premium'].map((m, i) => (
        <g key={m} transform={`translate(300 ${60 + i * 52})`}>
          <rect width="196" height="40" rx="9" fill="#141B45" stroke={line} />
          <circle cx="20" cy="20" r="9" fill={accent} fillOpacity=".7" />
          <text x="38" y="25" fontSize="12" fill={txt} fontFamily="Instrument Sans Variable">
            {m}
          </text>
        </g>
      ))}
      <text x="24" y="300" fontSize="34" fill={txt} fontFamily="Anybody Variable" fontWeight="800">
        248
      </text>
      <text x="100" y="298" fontSize="12" fill={dim} fontFamily="Instrument Sans Variable">
        active members
      </text>
    </Window>
  )
}

function Konnect({ accent }: P) {
  return (
    <Window label="FASTKonnect social app with friend requests and a chat" title="FASTKonnect">
      <rect x="0" y="36" width="150" height="316" fill="#0B113A" />
      {['Feed', 'Friends', 'Messages', 'Alerts'].map((s, i) => (
        <text key={s} x="22" y={78 + i * 34} fontSize="13" fill={i === 2 ? accent : dim} fontFamily="Instrument Sans Variable">
          {s}
        </text>
      ))}
      {[
        { t: 'Are you joining the hackathon?', me: false },
        { t: 'Yes! Team of three, need a designer', me: true },
        { t: 'I know someone, adding them', me: false },
      ].map((m, i) => (
        <g key={i} className="pv-bubble" style={{ animationDelay: `${i * 0.8}s` }} transform={`translate(${m.me ? 270 : 170} ${70 + i * 62})`}>
          <rect width="230" height="40" rx="14" fill={m.me ? accent : '#141B45'} fillOpacity={m.me ? 0.25 : 1} stroke={m.me ? accent : line} />
          <text x="14" y="25" fontSize="12" fill={txt} fontFamily="Instrument Sans Variable">
            {m.t}
          </text>
        </g>
      ))}
      <g transform="translate(170 270)" className="pv-toast">
        <rect width="330" height="50" rx="12" fill="#141B45" stroke={accent} strokeOpacity=".6" />
        <text x="16" y="30" fontSize="12.5" fill={txt} fontFamily="Instrument Sans Variable">
          Hamza sent you a friend request
        </text>
        <rect x="250" y="12" width="66" height="26" rx="13" fill={accent} />
        <text x="283" y="29" textAnchor="middle" fontSize="11" fill={ink} fontWeight="600" fontFamily="Instrument Sans Variable">
          Accept
        </text>
      </g>
    </Window>
  )
}

function Badminton({ accent }: P) {
  return (
    <Frame label="Badminton court from above with tracked players and the shuttle's flight path">
      <g transform="translate(120 30)" stroke="rgba(230,234,255,.35)" fill="none" strokeWidth="1.5">
        <rect width="360" height="360" fill="#0E2A2A" fillOpacity=".5" />
        <line x1="0" y1="180" x2="360" y2="180" stroke={txt} strokeWidth="3" />
        <line x1="0" y1="120" x2="360" y2="120" />
        <line x1="0" y1="240" x2="360" y2="240" />
        <line x1="180" y1="0" x2="180" y2="120" />
        <line x1="180" y1="240" x2="180" y2="360" />
        <line x1="28" y1="0" x2="28" y2="360" />
        <line x1="332" y1="0" x2="332" y2="360" />
      </g>
      <path className="pv-shuttle" d="M220 330 Q 300 120, 400 70 Q 330 220, 250 300" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="6 6" />
      {[
        { x: 190, y: 290, c: 'player A 0.97' },
        { x: 370, y: 50, c: 'player B 0.95' },
      ].map((b) => (
        <g key={b.c} className="pv-track" transform={`translate(${b.x} ${b.y})`}>
          <rect width="60" height="70" fill="none" stroke={accent} strokeWidth="2" />
          <rect y="-18" width="96" height="16" fill={accent} />
          <text x="5" y="-6" fontSize="10" fill={ink} fontFamily="JetBrains Mono Variable">
            {b.c}
          </text>
        </g>
      ))}
      {[...Array(14)].map((_, i) => (
        <circle key={i} cx={150 + ((i * 53) % 300)} cy={60 + ((i * 97) % 120)} r={6 + (i % 4) * 3} fill="#FF6B6B" fillOpacity=".18" />
      ))}
      <text x="20" y="400" fontSize="11" fill={dim} fontFamily="JetBrains Mono Variable">
        YOLOv8 + ByteTrack · TrackNetV3 shuttle
      </text>
    </Frame>
  )
}

function Legal({ accent }: P) {
  return (
    <Frame label="Legal answer with verified citations linked to a temporal memory graph">
      <g transform="translate(40 40)">
        <rect width="300" height="300" rx="12" fill="#141B45" stroke={line} />
        {[...Array(9)].map((_, i) => (
          <rect key={i} x="20" y={30 + i * 28} width={i % 3 === 2 ? 180 : 260} height="8" rx="4" fill="rgba(230,234,255,.12)" />
        ))}
        <rect x="20" y="86" width="120" height="14" rx="4" fill={accent} fillOpacity=".3" stroke={accent} className="pv-highlight" />
        <rect x="80" y="170" width="140" height="14" rx="4" fill={accent} fillOpacity=".3" stroke={accent} className="pv-highlight" style={{ animationDelay: '.8s' }} />
        <text x="20" y="285" fontSize="11" fill={accent} fontFamily="JetBrains Mono Variable">
          ✓ 2 citations grounded · 1 dropped
        </text>
      </g>
      <line x1="380" y1="360" x2="570" y2="360" stroke={line} />
      {['2019', '2022', '2025'].map((y, i) => (
        <text key={y} x={385 + i * 80} y="380" fontSize="10" fill={dim} fontFamily="JetBrains Mono Variable">
          {y}
        </text>
      ))}
      {[
        [420, 90], [500, 140], [440, 210], [530, 250], [400, 300], [500, 320],
      ].map(([x, y], i, arr) => (
        <g key={i}>
          {i > 0 && <line x1={arr[i - 1][0]} y1={arr[i - 1][1]} x2={x} y2={y} stroke={line} />}
          <circle cx={x} cy={y} r="9" fill={i % 2 ? '#141B45' : accent} stroke={accent} className="pv-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
        </g>
      ))}
    </Frame>
  )
}

function Tickets({ accent }: P) {
  const lanes = ['Urgent', 'Billing', 'Technical']
  return (
    <Frame label="Support tickets being sorted into priority lanes">
      {lanes.map((l, i) => (
        <g key={l} transform={`translate(${210 + i * 128} 40)`}>
          <rect width="112" height="340" rx="12" fill="#141B45" stroke={line} />
          <text x="14" y="26" fontSize="12" fill={txt} fontFamily="Instrument Sans Variable">
            {l}
          </text>
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} className="pv-ticket" style={{ animationDelay: `${i * 0.7}s`, ['--lane' as string]: `${(i % 3) * 128}px`, ['--row' as string]: `${Math.floor(i / 3) * 54}px` }}>
          <rect x="40" y="180" width="96" height="44" rx="9" fill={i % 3 === 0 ? accent : '#1C2560'} fillOpacity={i % 3 === 0 ? 0.3 : 1} stroke={accent} strokeOpacity=".5" />
          <rect x="52" y="194" width="60" height="6" rx="3" fill="rgba(230,234,255,.5)" />
          <rect x="52" y="206" width="40" height="6" rx="3" fill="rgba(230,234,255,.25)" />
        </g>
      ))}
      <text x="40" y="160" fontSize="11" fill={dim} fontFamily="JetBrains Mono Variable">
        inbox
      </text>
      <text x="40" y="400" fontSize="11" fill={dim} fontFamily="JetBrains Mono Variable">
        refused: refund_over_limit (outside authority)
      </text>
    </Frame>
  )
}

export default function ProjectVisual({ type, accent, fit = 'slice' }: { type: Visual; accent: string; fit?: 'slice' | 'meet' }) {
  return <FitCtx.Provider value={fit}>{pick(type, accent)}</FitCtx.Provider>
}

function pick(type: Visual, accent: string) {
  switch (type) {
    case 'workflow':
      return <Workflow accent={accent} />
    case 'agents':
      return <Agents accent={accent} />
    case 'clinic':
      return <Clinic accent={accent} />
    case 'quiz':
      return <Quiz accent={accent} />
    case 'phone-social':
      return <PhoneSocial accent={accent} />
    case 'phone-pill':
      return <PhonePill accent={accent} />
    case 'gym':
      return <Gym accent={accent} />
    case 'konnect':
      return <Konnect accent={accent} />
    case 'badminton':
      return <Badminton accent={accent} />
    case 'legal':
      return <Legal accent={accent} />
    case 'tickets':
      return <Tickets accent={accent} />
    default:
      return null
  }
}
