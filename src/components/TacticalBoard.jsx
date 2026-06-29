import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// A live animated tactical board showing a 4-3-3 high press scenario
// with animated passing lines and player movement paths

const PITCH_W = 400
const PITCH_H = 280

// Formation: 4-3-3 attacking shape
const PLAYERS = {
  home: [
    { id: 'GK',  x: 0.08, y: 0.50, label: 'GK' },
    { id: 'RB',  x: 0.22, y: 0.18, label: 'RB' },
    { id: 'CB1', x: 0.22, y: 0.38, label: 'CB' },
    { id: 'CB2', x: 0.22, y: 0.62, label: 'CB' },
    { id: 'LB',  x: 0.22, y: 0.82, label: 'LB' },
    { id: 'CM1', x: 0.42, y: 0.28, label: 'CM' },
    { id: 'CDM', x: 0.40, y: 0.50, label: '6' },
    { id: 'CM2', x: 0.42, y: 0.72, label: 'CM' },
    { id: 'RW',  x: 0.65, y: 0.15, label: 'RW' },
    { id: 'ST',  x: 0.70, y: 0.50, label: 'ST' },
    { id: 'LW',  x: 0.65, y: 0.85, label: 'LW' },
  ],
  opp: [
    { id: 'oGK',  x: 0.92, y: 0.50, label: 'GK' },
    { id: 'oCB1', x: 0.78, y: 0.38, label: 'CB' },
    { id: 'oCB2', x: 0.78, y: 0.62, label: 'CB' },
  ]
}

// Animated passing sequences
const PASS_SEQUENCES = [
  // GK → CB1 → CM → ST
  [
    { from: 'GK', to: 'CB1', delay: 0.5 },
    { from: 'CB1', to: 'CDM', delay: 1.8 },
    { from: 'CDM', to: 'CM1', delay: 3.1 },
    { from: 'CM1', to: 'ST', delay: 4.4 },
  ]
]

// Movement paths (arrows showing where players will run)
const RUNS = [
  { from: { x: 0.65, y: 0.15 }, to: { x: 0.80, y: 0.22 }, label: 'overlapping run' },
  { from: { x: 0.70, y: 0.50 }, to: { x: 0.82, y: 0.42 }, label: '' },
]

function px(pct, total) { return pct * total }

export default function TacticalBoard({ className = '', compact = false }) {
  const svgRef = useRef(null)
  const passLinesRef = useRef([])
  const ballRef = useRef(null)
  const runLinesRef = useRef([])

  useEffect(() => {
    if (!svgRef.current) return
    const svg = svgRef.current

    // Animate run lines drawing in
    const runPaths = svg.querySelectorAll('.run-path')
    gsap.fromTo(runPaths,
      { strokeDashoffset: 200 },
      { strokeDashoffset: 0, duration: 1.2, stagger: 0.3, ease: 'power2.inOut', delay: 0.5 }
    )

    // Animate pass sequence
    const passLines = svg.querySelectorAll('.pass-line')
    const playerDots = svg.querySelectorAll('.player-dot-home')

    // Sequential pass animation loop
    const animatePasses = () => {
      const seq = PASS_SEQUENCES[0]
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 })

      // Reset all lines
      tl.set(passLines, { strokeDashoffset: 300, opacity: 0 })

      seq.forEach((pass, i) => {
        const line = svg.querySelector(`#pass-${pass.from}-${pass.to}`)
        if (line) {
          tl.to(line, {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.inOut',
          }, pass.delay)
          // Fade previous
          if (i > 0) {
            const prev = seq[i - 1]
            const prevLine = svg.querySelector(`#pass-${prev.from}-${prev.to}`)
            if (prevLine) tl.to(prevLine, { opacity: 0.2, duration: 0.4 }, pass.delay + 0.3)
          }
        }
      })

      // Fade all at end
      tl.to(passLines, { opacity: 0, duration: 0.5 }, '+=1')
    }

    animatePasses()

    // Subtle player float
    playerDots.forEach((dot, i) => {
      gsap.to(dot, {
        y: i % 2 === 0 ? -1.5 : 1.5,
        duration: 2 + i * 0.3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    })

    return () => gsap.killTweensOf([passLines, playerDots, runPaths])
  }, [])

  const W = compact ? 300 : PITCH_W
  const H = compact ? 210 : PITCH_H
  const scale = compact ? 0.75 : 1

  const getPlayerPos = (id) => {
    const all = [...PLAYERS.home, ...PLAYERS.opp]
    const p = all.find(p => p.id === id)
    return p ? { x: px(p.x, PITCH_W), y: px(p.y, PITCH_H) } : null
  }

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${PITCH_W} ${PITCH_H}`}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <marker id="arrow-teal" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
          <polygon points="0 0, 5 2.5, 0 5" fill="rgba(0,161,157,0.7)" />
        </marker>
        <marker id="arrow-gold" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
          <polygon points="0 0, 5 2.5, 0 5" fill="rgba(212,175,55,0.7)" />
        </marker>
        <marker id="arrow-pass" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto">
          <polygon points="0 0, 4 2, 0 4" fill="rgba(255,255,255,0.8)" />
        </marker>
        <filter id="playerGlow">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>

      {/* Pitch surface - very subtle green tint */}
      <rect x="0" y="0" width={PITCH_W} height={PITCH_H}
        fill="rgba(0,20,15,0.3)" rx="2"/>

      {/* Pitch lines */}
      {/* Outer boundary */}
      <rect x="10" y="10" width={PITCH_W - 20} height={PITCH_H - 20}
        stroke="rgba(0,161,157,0.18)" strokeWidth="1" fill="none"/>

      {/* Centre line */}
      <line x1={PITCH_W/2} y1="10" x2={PITCH_W/2} y2={PITCH_H - 10}
        stroke="rgba(0,161,157,0.12)" strokeWidth="0.8"/>

      {/* Centre circle */}
      <circle cx={PITCH_W/2} cy={PITCH_H/2} r="40"
        stroke="rgba(0,161,157,0.12)" strokeWidth="0.8" fill="none"/>
      <circle cx={PITCH_W/2} cy={PITCH_H/2} r="2"
        fill="rgba(0,161,157,0.2)"/>

      {/* Left penalty area */}
      <rect x="10" y={PITCH_H * 0.27} width="70" height={PITCH_H * 0.46}
        stroke="rgba(0,161,157,0.12)" strokeWidth="0.8" fill="none"/>
      {/* Left 6-yard */}
      <rect x="10" y={PITCH_H * 0.37} width="28" height={PITCH_H * 0.26}
        stroke="rgba(0,161,157,0.08)" strokeWidth="0.6" fill="none"/>

      {/* Right penalty area */}
      <rect x={PITCH_W - 80} y={PITCH_H * 0.27} width="70" height={PITCH_H * 0.46}
        stroke="rgba(0,161,157,0.12)" strokeWidth="0.8" fill="none"/>
      <rect x={PITCH_W - 38} y={PITCH_H * 0.37} width="28" height={PITCH_H * 0.26}
        stroke="rgba(0,161,157,0.08)" strokeWidth="0.6" fill="none"/>

      {/* Penalty spots */}
      <circle cx="88" cy={PITCH_H/2} r="1.5" fill="rgba(0,161,157,0.18)"/>
      <circle cx={PITCH_W - 88} cy={PITCH_H/2} r="1.5" fill="rgba(0,161,157,0.18)"/>

      {/* ─── SPACE HIGHLIGHT: channel between CB and LB ─── */}
      <ellipse
        cx={px(0.80, PITCH_W)} cy={px(0.50, PITCH_H)}
        rx="22" ry="28"
        fill="rgba(212,175,55,0.06)"
        stroke="rgba(212,175,55,0.15)"
        strokeWidth="0.8"
        strokeDasharray="3 2"
      />
      <text x={px(0.80, PITCH_W)} y={px(0.50, PITCH_H) - 32}
        textAnchor="middle" fill="rgba(212,175,55,0.4)"
        fontSize="6" fontFamily="monospace" letterSpacing="0.05em">
        SPACE
      </text>

      {/* ─── PASS LINES ─── */}
      {PASS_SEQUENCES[0].map(({ from, to }) => {
        const a = getPlayerPos(from)
        const b = getPlayerPos(to)
        if (!a || !b) return null
        const dx = b.x - a.x, dy = b.y - a.y
        const len = Math.sqrt(dx*dx + dy*dy)
        return (
          <line
            key={`pass-${from}-${to}`}
            id={`pass-${from}-${to}`}
            className="pass-line"
            x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="1.2"
            strokeDasharray={`${len} ${len}`}
            strokeDashoffset={len}
            opacity="0"
            markerEnd="url(#arrow-pass)"
          />
        )
      })}

      {/* ─── MOVEMENT RUNS ─── */}
      {RUNS.map((run, i) => (
        <line
          key={i}
          className="run-path"
          x1={px(run.from.x, PITCH_W)} y1={px(run.from.y, PITCH_H)}
          x2={px(run.to.x, PITCH_W)} y2={px(run.to.y, PITCH_H)}
          stroke="rgba(0,161,157,0.5)"
          strokeWidth="1"
          strokeDasharray="200 200"
          strokeDashoffset="200"
          markerEnd="url(#arrow-teal)"
        />
      ))}

      {/* ─── OPPONENT PLAYERS ─── */}
      {PLAYERS.opp.map(p => (
        <g key={p.id} transform={`translate(${px(p.x, PITCH_W)},${px(p.y, PITCH_H)})`}>
          <circle r="9" fill="rgba(212,175,55,0.12)" stroke="rgba(212,175,55,0.4)" strokeWidth="1.2"/>
          <text y="1" textAnchor="middle" dominantBaseline="middle"
            fill="rgba(212,175,55,0.7)" fontSize="5.5" fontWeight="700" fontFamily="monospace">
            {p.label}
          </text>
        </g>
      ))}

      {/* ─── HOME PLAYERS ─── */}
      {PLAYERS.home.map(p => (
        <g
          key={p.id}
          className="player-dot-home"
          transform={`translate(${px(p.x, PITCH_W)},${px(p.y, PITCH_H)})`}
        >
          <circle r="10" fill="rgba(0,161,157,0.15)" stroke="rgba(0,161,157,0.55)" strokeWidth="1.2"/>
          <text y="1" textAnchor="middle" dominantBaseline="middle"
            fill="rgba(0,161,157,0.9)" fontSize="5.5" fontWeight="700" fontFamily="monospace">
            {p.label}
          </text>
        </g>
      ))}

      {/* Formation label */}
      <text x="16" y={PITCH_H - 14}
        fill="rgba(0,161,157,0.25)" fontSize="7"
        fontFamily="monospace" letterSpacing="0.08em">
        4 – 3 – 3 / HIGH PRESS
      </text>
    </svg>
  )
}
