import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import football from "../assets/football-3d.png";
import stadiumBg from "../assets/stadium-hero.jpg";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

// ─── SPOTLIGHT ────────────────────────────────────────────────────────────────
function Spotlight({ opacity = 1 }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ opacity }}>
      <div style={{
        position: 'absolute',
        top: '-20%', left: '50%', transform: 'translateX(-50%)',
        width: '900px', height: '1100px',
        background: 'conic-gradient(from 270deg at 50% 0%, transparent 70deg, rgba(255,255,255,0.035) 90deg, transparent 110deg)',
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '1200px', height: '1200px',
        background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 40%, transparent 70%)',
      }}/>
    </div>
  )
}

// ─── PARTICLES ────────────────────────────────────────────────────────────────
function ParticleBurst({ trigger, onComplete }) {
  const canvasRef = useRef(null)
  const particles = useRef([])
  const rafRef = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    if (!trigger || started.current) return
    started.current = true
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const W = canvas.width = window.innerWidth
    const H = canvas.height = window.innerHeight
    const cx = W / 2, cy = H / 2

    // Create 280 particles from center
    particles.current = Array.from({ length: 280 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 280 + (Math.random() - 0.5) * 0.4
      const speed = 2 + Math.random() * 8
      const isTeal = Math.random() < 0.3
      return {
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.008 + Math.random() * 0.015,
        size: 1.5 + Math.random() * 3,
        color: isTeal
          ? `rgba(0,${160 + Math.floor(Math.random()*30)},${150 + Math.floor(Math.random()*30)}`
          : `rgba(${200 + Math.floor(Math.random()*55)},${200 + Math.floor(Math.random()*55)},${200 + Math.floor(Math.random()*55)}`,
        gravity: 0.05 + Math.random() * 0.08,
      }
    })

    let frame = 0
    const animate = () => {
      ctx.clearRect(0, 0, W, H)
      let alive = 0
      particles.current.forEach(p => {
        if (p.life <= 0) return
        alive++
        p.x += p.vx
        p.y += p.vy
        p.vy += p.gravity
        p.vx *= 0.97
        p.life -= p.decay
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color},${p.life})`
        ctx.fill()
      })
      frame++
      if (alive > 0) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        onComplete?.()
      }
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [trigger])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-50"
      style={{ opacity: trigger ? 1 : 0 }}
    />
  )
}

// ─── DASHBOARD PREVIEW ────────────────────────────────────────────────────────
function DashboardPreview({ visible }) {
  const metrics = [
    { label: 'Spatial Awareness', value: 87, color: '#00A19D', unit: '/100' },
    { label: 'Decision Speed',    value: 0.8,  color: '#D4AF37', unit: 's avg' },
    { label: 'Pass Accuracy',     value: 94, color: '#00A19D', unit: '%' },
    { label: 'Pressing Intensity',value: 72, color: '#536877', unit: '/100' },
  ]

  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-1000"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div style={{
        width: '580px', maxWidth: '90vw',
        background: 'rgba(15,20,25,0.92)',
        border: '1px solid rgba(0,161,157,0.18)',
        borderRadius: '4px',
        padding: '32px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 0 80px rgba(0,161,157,0.08), 0 40px 100px rgba(0,0,0,0.7)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div>
            <div style={{ fontSize: '9px', color: '#00A19D', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: '4px' }}>
              BallIQ · Intelligence Report
            </div>
            <div style={{ fontSize: '16px', color: '#fff', fontWeight: '700' }}>Player Analysis Dashboard</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00A19D', marginLeft: 'auto', animation: 'live-blink 1.8s ease-in-out infinite' }}/>
            <div style={{ fontSize: '9px', color: '#536877', fontFamily: 'monospace', marginTop: '4px' }}>LIVE</div>
          </div>
        </div>

        {/* Heatmap strip */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '9px', color: '#536877', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: '8px' }}>
            Touch Heatmap
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(18,1fr)', gap: '2px', height: '36px' }}>
            {Array.from({ length: 18 * 4 }, (_, i) => {
              const col = i % 18
              const row = Math.floor(i / 18)
              // Gaussian-ish hotspot around col 11, row 1-2
              const dx = (col - 11) / 5
              const dy = (row - 1.5) / 1
              const intensity = Math.max(0, 1 - (dx*dx + dy*dy))
              const alpha = intensity * 0.85
              const g = Math.floor(140 + intensity * 60)
              const color = intensity > 0.5
                ? `rgba(212,${Math.floor(175 + intensity*40)},55,${alpha})`
                : `rgba(0,${g},${g - 10},${alpha})`
              return (
                <div key={i} style={{
                  background: alpha > 0.05 ? color : 'rgba(255,255,255,0.03)',
                  borderRadius: '1px',
                }}/>
              )
            }).filter((_, i) => i < 18)}
          </div>
        </div>

        {/* Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {metrics.map((m, i) => (
            <div key={i} style={{ padding: '14px', background: 'rgba(255,255,255,0.025)', borderRadius: '3px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '9px', color: '#536877', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: '8px' }}>
                {m.label}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
                <span style={{ fontSize: '28px', fontWeight: '900', color: m.color, lineHeight: 1 }}>
                  {m.value}
                </span>
                <span style={{ fontSize: '11px', color: '#536877' }}>{m.unit}</span>
              </div>
              {m.unit !== 's avg' && (
                <div style={{ height: '2px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${m.value}%`, background: m.color, borderRadius: '2px', transition: 'width 1.5s ease' }}/>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


// ─── POSITION INFO ────────────────────────────────────────────────────────────
const POSITION_DATA = {
  GK:  { name: 'Goalkeeper',               desc: 'Commands the box, organizes the defense, and launches attacks with distribution.',                    players: ['Lev Yashin', 'Gianluigi Buffon', 'Manuel Neuer', 'Peter Schmeichel'] },
  RB:  { name: 'Right Back',               desc: 'Stops wingers and bombs forward to provide width and crossing threat down the right.',                 players: ['Cafu', 'Dani Alves', 'Trent Alexander-Arnold', 'Philipp Lahm'] },
  CB:  { name: 'Centre Back',              desc: 'Wins aerial duels, reads danger early, and organizes the entire defensive structure.',                 players: ['Franz Beckenbauer', 'Alessandro Nesta', 'Virgil van Dijk', 'Franco Baresi'] },
  LB:  { name: 'Left Back',               desc: 'Combines defensive solidity with overlapping runs to create overloads on the left flank.',             players: ['Paolo Maldini', 'Roberto Carlos', 'Andrew Robertson', 'Marcelo'] },
  CM:  { name: 'Central Midfielder',       desc: 'Controls tempo, links defense to attack, and covers ground relentlessly across the pitch.',            players: ['Xavi Hernandez', 'Luka Modrić', 'Andrea Pirlo', 'Steven Gerrard'] },
  CAM: { name: 'Attacking Midfielder',     desc: 'The number 10 — operates between the lines, unlocking defenses with vision, dribbling, and final-third creativity.', players: ['Zinedine Zidane', 'Ronaldinho', 'Juan Román Riquelme', 'Kevin De Bruyne'] },
  CDM: { name: 'Defensive Midfielder',     desc: 'The pivot — shields the back four, intercepts attacks, and recycles possession calmly.',              players: ['Claude Makélélé', 'Sergio Busquets', "N'Golo Kanté", 'Casemiro'] },
  RW:  { name: 'Right Winger',             desc: 'Uses pace and skill to isolate fullbacks, then crosses or cuts inside to finish.',                     players: ['Lionel Messi', 'Mohamed Salah', 'Gareth Bale', 'Arjen Robben'] },
  ST:  { name: 'Striker',                  desc: 'Clinical finisher in the box. Holds up play, links midfield, and makes runs in behind.',               players: ['Ronaldo Nazário', 'Thierry Henry', 'Robert Lewandowski', 'Karim Benzema'] },
  LW:  { name: 'Left Winger',              desc: 'Dribbles past fullbacks on the left, creating and scoring decisive chances.',                          players: ['Cristiano Ronaldo', 'Ronaldinho', 'Neymar Jr', 'Franck Ribéry'] },
}

// ─── TACTICAL LINES SCENE ─────────────────────────────────────────────────────
function TacticalScene({ visible }) {
  const svgRef  = useRef(null)
  const [hovered, setHovered] = useState(null)

  const W = 600, H = 360
  const STRIPES = 12

  const players = [
    { x: 0.08, y: 0.50, id: 'GK',  posKey: 'GK'  },
    { x: 0.22, y: 0.18, id: 'RB',  posKey: 'RB'  },
    { x: 0.22, y: 0.40, id: 'CB1', posKey: 'CB'  },
    { x: 0.22, y: 0.60, id: 'CB2', posKey: 'CB'  },
    { x: 0.22, y: 0.82, id: 'LB',  posKey: 'LB'  },
    { x: 0.42, y: 0.50, id: 'CDM', posKey: 'CDM' },
    { x: 0.44, y: 0.72, id: 'CM',  posKey: 'CM'  },
    { x: 0.56, y: 0.32, id: 'CAM', posKey: 'CAM' },
    { x: 0.68, y: 0.85, id: 'RW',  posKey: 'RW'  },
    { x: 0.72, y: 0.50, id: 'ST',  posKey: 'ST'  },
    { x: 0.68, y: 0.15, id: 'LW',  posKey: 'LW'  },
  ]

  const label = (p) => {
    return p.id.replace(/\d$/, '')
  }

  useEffect(() => {
    if (!visible || !svgRef.current) return
    const dots = svgRef.current.querySelectorAll('.t-dot')
    gsap.fromTo(dots,
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.07, ease: 'back.out(2)', delay: 0.3 }
    )
  }, [visible])

  // Smart tooltip positioning — flip so it never overflows the pitch card
  const tooltipPos = (p) => {
    const isRight  = p.x > 0.55
    const isBottom = p.y > 0.70
    return {
      position: 'absolute',
      ...(isRight
        ? { right: `${(1 - p.x) * 100}%`, left: 'auto' }
        : { left: `${p.x * 100}%`,         right: 'auto' }),
      ...(isBottom
        ? { bottom: `${(1 - p.y) * 100 + 1}%`, top: 'auto' }
        : { top: `${p.y * 100}%`,               bottom: 'auto' }),
      transform: isRight
        ? (isBottom ? 'translate(-14px,-100%)' : 'translate(-14px,-50%)')
        : (isBottom ? 'translate(14px,-100%)'  : 'translate(14px,-50%)'),
      zIndex: 70,
      pointerEvents: 'none',
    }
  }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center transition-opacity duration-700"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Wrapper gives us a coordinate space for the tooltip */}
      <div style={{ position: 'relative', width: '80vw', maxWidth: '680px' }}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: '100%', display: 'block', borderRadius: '6px', overflow: 'hidden' }}
        >
          {/* ── GREEN PITCH ── */}
          <rect x="0" y="0" width={W} height={H} fill="#0c2b18" />

          {/* Alternating grass stripes */}
          {Array.from({ length: STRIPES }, (_, i) => (
            <rect key={i} x={0} y={i * (H / STRIPES)} width={W} height={H / STRIPES}
              fill={i % 2 === 0 ? 'rgba(255,255,255,0.022)' : 'transparent'} />
          ))}

          {/* ── WHITE PITCH MARKINGS ── */}
          {/* Outer boundary */}
          <rect x="16" y="12" width={W - 32} height={H - 24}
            stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" fill="none" rx="1" />

          {/* Halfway line */}
          <line x1={W/2} y1="12" x2={W/2} y2={H-12}
            stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" />

          {/* Centre circle + spot */}
          <circle cx={W/2} cy={H/2} r={H * 0.195}
            stroke="rgba(255,255,255,0.42)" strokeWidth="1.1" fill="none" />
          <circle cx={W/2} cy={H/2} r="3.5" fill="rgba(255,255,255,0.6)" />

          {/* Left penalty area */}
          <rect x="16" y={H*0.235} width={W*0.148} height={H*0.53}
            stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" fill="none" />
          {/* Left 6-yard */}
          <rect x="16" y={H*0.355} width={W*0.062} height={H*0.29}
            stroke="rgba(255,255,255,0.3)" strokeWidth="0.9" fill="none" />
          {/* Left goal */}
          <rect x="0" y={H*0.395} width="16" height={H*0.21}
            stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" fill="rgba(255,255,255,0.04)" />
          {/* Left penalty spot */}
          <circle cx={W*0.175} cy={H/2} r="2.8" fill="rgba(255,255,255,0.55)" />
          {/* Left penalty arc */}
          <path d={`M ${W*0.148+16} ${H/2-H*0.17} A ${H*0.19} ${H*0.19} 0 0 1 ${W*0.148+16} ${H/2+H*0.17}`}
            stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />

          {/* Right penalty area */}
          <rect x={W-16-W*0.148} y={H*0.235} width={W*0.148} height={H*0.53}
            stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" fill="none" />
          {/* Right 6-yard */}
          <rect x={W-16-W*0.062} y={H*0.355} width={W*0.062} height={H*0.29}
            stroke="rgba(255,255,255,0.3)" strokeWidth="0.9" fill="none" />
          {/* Right goal */}
          <rect x={W-16} y={H*0.395} width="16" height={H*0.21}
            stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" fill="rgba(255,255,255,0.04)" />
          {/* Right penalty spot */}
          <circle cx={W-W*0.175} cy={H/2} r="2.8" fill="rgba(255,255,255,0.55)" />
          {/* Right penalty arc */}
          <path d={`M ${W-16-W*0.148} ${H/2-H*0.17} A ${H*0.19} ${H*0.19} 0 0 0 ${W-16-W*0.148} ${H/2+H*0.17}`}
            stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />

          {/* Corner arcs */}
          <path d={`M 16 26 A 12 12 0 0 1 28 12`}         stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
          <path d={`M 16 ${H-26} A 12 12 0 0 0 28 ${H-12}`}    stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
          <path d={`M ${W-16} 26 A 12 12 0 0 0 ${W-28} 12`}    stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
          <path d={`M ${W-16} ${H-26} A 12 12 0 0 1 ${W-28} ${H-12}`} stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />

          {/* ── PLAYERS ── */}
          {players.map((p, i) => {
            const isHov = hovered?.id === p.id
            const cx = p.x * W, cy = p.y * H
            return (
              <g
                key={i}
                className="t-dot"
                style={{ opacity: 0, cursor: 'pointer' }}
                onMouseEnter={() => setHovered(p)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Hover halo */}
                {isHov && (
                  <circle cx={cx} cy={cy} r="22"
                    fill="rgba(0,161,157,0.12)"
                    stroke="rgba(0,200,190,0.35)" strokeWidth="1.2" strokeDasharray="4 3" />
                )}
                {/* Main dot */}
                <circle cx={cx} cy={cy} r="14"
                  fill={isHov ? 'rgba(0,161,157,0.35)' : 'rgba(0,161,157,0.14)'}
                  stroke={isHov ? '#00d4cf' : 'rgba(0,161,157,0.65)'}
                  strokeWidth={isHov ? 2.2 : 1.5} />
                {/* Label */}
                <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle"
                  fill={isHov ? '#fff' : 'rgba(0,220,210,0.95)'}
                  fontSize="8" fontWeight="800" fontFamily="monospace">
                  {label(p)}
                </text>
              </g>
            )
          })}


          {/* Formation badge */}
          <text x="20" y={H - 10}
            fill="rgba(255,255,255,0.25)" fontSize="9"
            fontFamily="monospace" letterSpacing="0.1em">
            4–3–3 · HIGH PRESS
          </text>
        </svg>

        {/* ── HOVER TOOLTIP ── */}
        {hovered && POSITION_DATA[hovered.posKey] && (() => {
          const info = POSITION_DATA[hovered.posKey]
          return (
            <div style={tooltipPos(hovered)}>
              <div style={{
                background: 'rgba(6,12,18,0.97)',
                border: '1px solid rgba(0,161,157,0.45)',
                borderRadius: '5px',
                padding: '13px 15px',
                width: '210px',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.75), 0 0 0 1px rgba(0,161,157,0.06)',
              }}>
                {/* Abbrev */}
                <div style={{ fontSize: '8px', color: '#00A19D', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: '4px' }}>
                  {hovered.posKey}
                </div>
                {/* Name */}
                <div style={{ fontSize: '15px', fontWeight: '800', color: '#fff', marginBottom: '7px', lineHeight: 1.15, fontFamily: 'Inter, system-ui, sans-serif' }}>
                  {info.name}
                </div>
                {/* Desc */}
                <p style={{ fontSize: '11.5px', color: '#8fa0ae', lineHeight: 1.6, marginBottom: '11px', fontFamily: 'Inter, system-ui, sans-serif' }}>
                  {info.desc}
                </p>
                {/* Players */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '10px' }}>
                  <div style={{ fontSize: '8px', color: '#3d5566', letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: '8px' }}>
                    Icons of the role
                  </div>
                  {info.players.map((name, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: i < 3 ? '5px' : 0 }}>
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00A19D', flexShrink: 0, boxShadow: '0 0 7px rgba(0,161,157,0.7)' }} />
                      <span style={{ fontSize: '11.5px', color: '#c5d5e0', fontWeight: '500', fontFamily: 'Inter, system-ui, sans-serif' }}>{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })()}
      </div>
    </div>
  )
}

// ─── MAIN CINEMATIC INTRO ─────────────────────────────────────────────────────
export default function CinematicIntro({ onEnterSite }) {
  const wrapRef         = useRef(null)
  const ballWrapRef     = useRef(null)
  const spotRef         = useRef(null)
  const line1Ref        = useRef(null)
  const line2Ref        = useRef(null)
  const openSectionRef  = useRef(null)
  const flashRef        = useRef(null)
  const scroll1Ref    = useRef(null)
  const scroll2Ref    = useRef(null)
  const scroll4Ref    = useRef(null)
  const scroll5Ref    = useRef(null)
  const ballContRef   = useRef(null)  // absolute positioned ball in scroll space
  const headlineS1Ref = useRef(null)
  const headlineS3Ref = useRef(null)
  const headlineS4Ref = useRef(null)
  const ctaRef        = useRef(null)
  const audioCtxRef   = useRef(null)
  const ballImgRef = useRef(null)
  const stadiumRef = useRef(null)

  const [particleTrigger, setParticleTrigger]   = useState(false)
  const [showDashboard,   setShowDashboard]      = useState(false)
  const [showTactical,    setShowTactical]       = useState(false)
  const [ballVisible,     setBallVisible]        = useState(true)
  const [done,            setDone]               = useState(false)

  // ── Ambient audio (Web Audio API — no file needed) ───────────────────────
  const playAmbient = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      audioCtxRef.current = ctx

      // Low rumble / stadium hum
      const createNoise = (freq, gain, dur) => {
        const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate)
        const data = buf.getChannelData(0)
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.3
        const src = ctx.createBufferSource()
        src.buffer = buf
        src.loop = true
        const filter = ctx.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.value = freq
        const g = ctx.createGain()
        g.gain.setValueAtTime(0, ctx.currentTime)
        g.gain.linearRampToValueAtTime(gain, ctx.currentTime + 2)
        g.gain.linearRampToValueAtTime(0, ctx.currentTime + dur - 1)
        src.connect(filter)
        filter.connect(g)
        g.connect(ctx.destination)
        src.start()
        setTimeout(() => { try { src.stop() } catch(e){} }, dur * 1000)
      }

      // Crowd whisper
      createNoise(800, 0.04, 30)
      createNoise(300, 0.025, 30)

      // Very subtle tonal hum
      const osc = ctx.createOscillator()
      osc.frequency.value = 55
      osc.type = 'sine'
      const g2 = ctx.createGain()
      g2.gain.setValueAtTime(0, ctx.currentTime)
      g2.gain.linearRampToValueAtTime(0.015, ctx.currentTime + 3)
      osc.connect(g2)
      g2.connect(ctx.destination)
      osc.start()
      setTimeout(() => { try { osc.stop() } catch(e){} }, 25000)

      // Kick sound at scroll2 point (simulated with short noise burst)
      const kick = () => {
        const buf = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate)
        const data = buf.getChannelData(0)
        for (let i = 0; i < data.length; i++) {
          const t = i / ctx.sampleRate
          data[i] = Math.sin(2 * Math.PI * 60 * t * Math.exp(-t * 30)) * Math.exp(-t * 15) * 0.5
        }
        const src2 = ctx.createBufferSource()
        src2.buffer = buf
        const g3 = ctx.createGain()
        g3.gain.value = 0.4
        src2.connect(g3)
        g3.connect(ctx.destination)
        src2.start()
      }
      window.balliqKick = kick
    } catch (e) {}
  }

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Audio: trigger on first scroll ────────────────────────────────
      const onFirstScroll = () => {
        playAmbient()
        window.removeEventListener('scroll', onFirstScroll)
      }
      window.addEventListener('scroll', onFirstScroll, { passive: true })

      // ── OPENING: spotlight + ball appear (load animation) ────────────
      const openTL = gsap.timeline({ delay: 0.2 })

      openTL.fromTo(spotRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.8, ease: 'power2.inOut' }
      )
      openTL.fromTo(ballWrapRef.current,
        { opacity: 0, scale: 0.3, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: 'expo.out' },
        '-=1.3'
      )
      openTL.call(() => {
        gsap.to(ballWrapRef.current, {
          rotation: 360, duration: 25, repeat: -1, ease: 'none'
        })
      }, [], '+=0.1')

      // ── SCROLL-DRIVEN OPENING: expand → text → hand off to tactical ──
      const introScrollTL = gsap.timeline({ paused: true })

      // Ball grows as you scroll
      introScrollTL.to(ballWrapRef.current,
        { scale: 3.5, ease: 'power1.inOut', duration: 0.55 }, 0
      )

      // Text fades in while ball is mid-grow
      introScrollTL.fromTo(line1Ref.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, ease: 'power2.out', duration: 0.20 }, 0.28
      )
      introScrollTL.fromTo(line2Ref.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, ease: 'power2.out', duration: 0.20 }, 0.42
      )

      ScrollTrigger.create({
        trigger: openSectionRef.current,
        start: 'top top',
        end: '+=180%',
        pin: true,
        scrub: 1.2,
        animation: introScrollTL,
      })


      // ── SCROLL-DRIVEN SCENES ──────────────────────────────────────────
      // Each scene is pinned with scrub

      // Scene 1 — tactical board, ball rolls, formations
      ScrollTrigger.create({
        trigger: scroll1Ref.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
        scrub: 0.8,
        onEnter: () => setShowTactical(true),
        onLeaveBack: () => setShowTactical(false),
      })

      // Scene 2 — explosion + particles → dashboard
      ScrollTrigger.create({
        trigger: scroll2Ref.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
        onEnter: () => {
          window.balliqKick?.()
          setParticleTrigger(true)
          setTimeout(() => setShowDashboard(true), 1200)
        },
        onLeaveBack: () => {
          setParticleTrigger(false)
          setShowDashboard(false)
        }
      })

      // Scene 3 — minimal quote
      ScrollTrigger.create({
        trigger: scroll4Ref.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
        scrub: 0.6,
        onEnter: () => setShowDashboard(false),
        onUpdate: (self) => {
          if (headlineS4Ref.current) {
            const p = self.progress
            gsap.set(headlineS4Ref.current, {
              opacity: p < 0.1 ? p / 0.1 : 1,
            })
          }
        }
      })

      // Scene 4 — CTA (pinSpacing left on so the last section has scroll room)
      ScrollTrigger.create({
        trigger: scroll5Ref.current,
        start: 'top top',
        end: '+=100%',
        pin: true,
        invalidateOnRefresh: true,
        onEnter: () => {
          const items = ctaRef.current?.querySelectorAll('.cta-item')
          if (items?.length) {
            gsap.fromTo(items,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', overwrite: true }
            )
          }
        },
        onEnterBack: () => {
          const items = ctaRef.current?.querySelectorAll('.cta-item')
          if (items?.length) {
            gsap.fromTo(items,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', overwrite: true }
            )
          }
        },
      })

    }, wrapRef)

    return () => ctx.revert()
  }, [])

  if (done) return null

  return (
    <div ref={wrapRef} className="relative" style={{ background: '#000' }}>
      {/* Noise */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9990, opacity: 0.03,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`
      }}/>

      {/* ── OPENING SCENE (pinned, scroll-driven) ──────────────────────── */}
      <section ref={openSectionRef} style={{
        position: 'relative', height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Spotlight */}
        <div ref={spotRef} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
          <Spotlight opacity={1}/>
        </div>
      <img
  src={stadiumBg}
  alt=""
  style={{
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: 0.35,
    filter: "brightness(0.4) blur(2px)",
    zIndex: 0,
  }}
/>

<div
  style={{
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at center, transparent 20%, rgba(0,0,0,.75) 100%)",
    zIndex: 1,
  }}
/>
        {/* Ball */}
        <div
  ref={ballWrapRef}
  className="relative flex items-center justify-center"
  style={{zIndex: 15, marginBottom: "60px",
  }}
>
  {/* Shadow */}
  <div
    className="absolute"
    style={{
      width: "190px",
      height: "28px",
      background: "rgba(0,0,0,0.45)",
      borderRadius: "50%",
      filter: "blur(28px)",
      bottom: "-35px",
      zIndex: 0,
    }}
  />

  {/* Football */}
  <img
    src={football}
    alt="Football"
    style={{
      width: "280px",
      height: "280px",
      objectFit: "contain",
      position: "relative",
      zIndex: 2,
      filter:
        "drop-shadow(0 0 80px rgba(0,190,180,.45)) drop-shadow(0 30px 90px rgba(0,0,0,.75))",
    }}
  />
        </div>

        {/* Lines */}
        <div style={{ position: 'relative', zIndex: 20, textAlign: 'center', marginTop: "40px" }}>
          <div ref={line1Ref} style={{
            opacity: 0,
            fontSize: 'clamp(2rem,6vw,5rem)',
            fontWeight: 900,
            color: '#fff',
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            marginBottom: '16px',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}>
            Football isn't played.
          </div>
          <div ref={line2Ref} style={{
            opacity: 0,
            fontSize: 'clamp(2rem,6vw,5rem)',
            fontWeight: 900,
            color: '#00A19D',
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            fontFamily: 'Inter, system-ui, sans-serif',
            textShadow: '0 0 60px rgba(0,161,157,0.5), 0 0 120px rgba(0,161,157,0.2)',
          }}>
            It's understood.
          </div>
        </div>

      </section>

      {/* ── SCENE 1: Tactical board ─────────────────────────────────────── */}
      <section ref={scroll1Ref} style={{ height: '100vh', position: 'relative', background: '#000', overflow: 'hidden' }}>
        <TacticalScene visible={showTactical}/>
        <div ref={headlineS1Ref} style={{
          position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', opacity: 0, width: '90vw', maxWidth: '700px',
        }}>
          <p style={{
            fontSize: 'clamp(1.75rem,5vw,4rem)', fontWeight: 900, color: '#fff',
            letterSpacing: '-0.03em', lineHeight: 1.1,
            fontFamily: 'Inter, system-ui, sans-serif',
          }}>
            Every great decision<br/>
            <span style={{ color: '#00A19D', textShadow: '0 0 40px rgba(0,161,157,0.4)' }}>
              begins before the pass.
            </span>
          </p>
        </div>
      </section>

      {/* ── SCENE 2: Explosion → Dashboard ──────────────────────────────── */}
      <section ref={scroll2Ref} style={{ height: '100vh', position: 'relative', background: '#000', overflow: 'hidden' }}>
        {/* Big ball that "gets kicked" */}
        {!particleTrigger && !showDashboard && (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'none',
          }}>
            <img
            ref={ballImgRef}
  src={football}
  alt="Football"
  style={{
    width: "220px",
    height: "220px",
    objectFit: "contain",
    animation: "floatBall 5s ease-in-out infinite",
    filter: `
      drop-shadow(0 0 40px rgba(0,161,157,.35))
      drop-shadow(0 35px 60px rgba(0,0,0,.65))
    `,
  }}
/>
          </div>
        )}
        <ParticleBurst trigger={particleTrigger} onComplete={() => {}}/>
        <DashboardPreview visible={showDashboard}/>
        {!showDashboard && (
          <div style={{
            position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)',
            textAlign: 'center',
          }}>
            <p style={{
              fontSize: 'clamp(0.85rem,2vw,1.1rem)', color: '#536877', letterSpacing: '0.15em',
              textTransform: 'uppercase', fontFamily: 'monospace',
            }}>
              Scroll to see what happens
            </p>
          </div>
        )}
      </section>

      {/* ── SCENE 3: Minimal quote ───────────────────────────────────────── */}
      <section ref={scroll4Ref} style={{ height: '100vh', position: 'relative', background: '#000', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div ref={headlineS4Ref} style={{ textAlign: 'center', maxWidth: '700px', padding: '0 24px', opacity: 0 }}>
          <p style={{
            fontSize: 'clamp(2.5rem,7vw,6rem)', fontWeight: 900, color: '#fff',
            letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: '40px',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}>
            The smartest players<br/>
            <span style={{ color: '#333' }}>touch the ball less.</span>
          </p>
          <div style={{ width: '1px', height: '40px', background: 'rgba(0,161,157,0.4)', margin: '0 auto 28px' }}/>
          <p style={{ fontSize: 'clamp(0.85rem,2vw,1rem)', color: '#536877', lineHeight: 1.7, maxWidth: '380px', margin: '0 auto' }}>
            Xavi averaged fewer than 90 seconds of possession per match — yet orchestrated every attack.
          </p>
          <p style={{ marginTop: '16px', fontSize: '10px', color: 'rgba(0,161,157,0.4)', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'monospace' }}>
            Intelligence over instinct
          </p>
        </div>
      </section>

      {/* ── SCENE 5: CTA ─────────────────────────────────────────────────── */}
      <section ref={scroll5Ref} style={{ height: '100vh', position: 'relative', background: '#000', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Pitch lines ghost */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.08, pointerEvents: 'none' }}>
          <svg viewBox="0 0 800 500" style={{ width: '90vw', maxWidth: '900px' }} fill="none">
            <rect x="20" y="20" width="760" height="460" stroke="#00A19D" strokeWidth="1"/>
            <line x1="400" y1="20" x2="400" y2="480" stroke="#00A19D" strokeWidth="0.8"/>
            <circle cx="400" cy="250" r="80" stroke="#00A19D" strokeWidth="0.8" fill="none"/>
            <rect x="20" y="140" width="130" height="220" stroke="#00A19D" strokeWidth="0.8" fill="none"/>
            <rect x="650" y="140" width="130" height="220" stroke="#00A19D" strokeWidth="0.8" fill="none"/>
          </svg>
        </div>

        <div ref={ctaRef} style={{ textAlign: 'center', position: 'relative', zIndex: 2, maxWidth: '700px', padding: '0 24px' }}>
          {/* Logo */}
          <div className="cta-item" style={{ opacity: 0, marginBottom: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <div style={{ position: 'relative', width: '36px', height: '36px' }}>
              <div style={{ position: 'absolute', inset: 0, background: '#00A19D', borderRadius: '4px', transform: 'rotate(45deg) scale(0.7)' }}/>
              <div style={{ position: 'absolute', inset: 0, border: '1px solid #D4AF37', borderRadius: '4px', transform: 'rotate(12deg) scale(0.85)', opacity: 0.6 }}/>
              <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: '12px' }}>IQ</span>
            </div>
            <span style={{ fontWeight: 900, color: '#fff', fontSize: '28px', letterSpacing: '-0.03em' }}>
              Ball<span style={{ color: '#00A19D' }}>IQ</span>
            </span>
          </div>

          {/* Taglines */}
          {['Think faster.', 'See more.', 'Play smarter.'].map((line, i) => (
            <p key={i} className="cta-item" style={{
              opacity: 0,
              fontSize: 'clamp(1.75rem,5vw,3.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: i === 2 ? '#00A19D' : i === 1 ? 'rgba(255,255,255,0.5)' : '#fff',
              textShadow: i === 2 ? '0 0 40px rgba(0,161,157,0.4)' : 'none',
              fontFamily: 'Inter, system-ui, sans-serif',
              marginBottom: '4px',
            }}>
              {line}
            </p>
          ))}

          {/* Divider */}
          <div className="cta-item" style={{ opacity: 0, margin: '36px auto', width: '40px', height: '1px', background: 'rgba(0,161,157,0.4)' }}/>

          {/* Buttons */}
          <div className="cta-item" style={{ opacity: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
            <button
              onClick={() => { setDone(true); setTimeout(() => onEnterSite?.(), 100) }}
              style={{
                padding: '14px 32px',
                background: '#00A19D',
                color: '#fff',
                fontWeight: 700,
                fontSize: '15px',
                border: 'none',
                borderRadius: '2px',
                cursor: 'pointer',
                letterSpacing: '0.02em',
                transition: 'background 0.3s ease',
              }}
              onMouseOver={e => e.target.style.background = '#008082'}
              onMouseOut={e => e.target.style.background = '#00A19D'}
            >
              Join BallIQ
            </button>
            <button
              onClick={() => { setDone(true); setTimeout(() => onEnterSite?.(), 100) }}
              style={{
                padding: '14px 32px',
                background: 'transparent',
                color: '#536877',
                fontWeight: 500,
                fontSize: '15px',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '2px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseOver={e => { e.target.style.borderColor = 'rgba(255,255,255,0.25)'; e.target.style.color = '#fff' }}
              onMouseOut={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.color = '#536877' }}
            >
              Explore the platform →
            </button>
          </div>

          {/* Skip link */}
          <button
            className="cta-item"
            onClick={() => { setDone(true); setTimeout(() => onEnterSite?.(), 100) }}
            style={{
              opacity: 0, background: 'none', border: 'none', cursor: 'pointer',
              color: '#333', fontSize: '11px', letterSpacing: '0.12em',
              textTransform: 'uppercase', fontFamily: 'monospace',
              textDecoration: 'none', transition: 'color 0.3s',
            }}
            onMouseOver={e => e.target.style.color = '#536877'}
            onMouseOut={e => e.target.style.color = '#333'}
          >
            Skip to platform
          </button>
        </div>
      </section>

      {/* Skip intro — always visible */}
      <button
        onClick={() => { setDone(true); setTimeout(() => onEnterSite?.(), 100) }}
        style={{
          position: 'fixed',
          top: '24px', right: '24px',
          zIndex: 9999,
          background: 'none',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '2px',
          padding: '8px 16px',
          color: '#333',
          fontSize: '10px',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          fontFamily: 'monospace',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
        onMouseOver={e => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; e.target.style.color = '#536877' }}
        onMouseOut={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.color = '#333' }}
      >
        Skip intro
      </button>

      {/* ── SCROLL CHEVRON — fixed, visible on every scene ─────────────── */}
      <div style={{
        position: 'fixed',
        bottom: '28px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2px',
        zIndex: 9998,
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        <span style={{
          fontSize: '8px',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.35)',
          fontFamily: 'monospace',
          marginBottom: '6px',
        }}>
          scroll to view
        </span>
        {/* First chevron */}
        <svg width="22" height="13" viewBox="0 0 22 13" fill="none"
          style={{ animation: 'chevron-bounce 1.6s ease-in-out infinite' }}>
          <path d="M2 2L11 11L20 2" stroke="rgba(255,255,255,0.55)"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {/* Second chevron — offset for stacked effect */}
        <svg width="22" height="13" viewBox="0 0 22 13" fill="none"
          style={{ animation: 'chevron-bounce2 1.6s ease-in-out infinite', animationDelay: '0.18s', marginTop: '-4px' }}>
          <path d="M2 2L11 11L20 2" stroke="rgba(255,255,255,0.25)"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  )
}
