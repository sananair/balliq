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

// ─── CHESS BOARD ─────────────────────────────────────────────────────────────
function ChessBoard({ visible }) {
  const boardRef = useRef(null)

  useEffect(() => {
    if (!visible || !boardRef.current) return
    const pieces = boardRef.current.querySelectorAll('.chess-piece')
    gsap.fromTo(pieces,
      { opacity: 0, scale: 0, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'back.out(2)' }
    )
  }, [visible])

  const SIZE = 8
  const cells = []
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const isDark = (r + c) % 2 === 1
      cells.push({ r, c, isDark })
    }
  }

  // Pieces: positions on a football-chess hybrid board
  const pieces = [
    // "Good" moves - teal glow
    { r: 2, c: 3, type: 'good', label: '▲' },
    { r: 3, c: 5, type: 'good', label: '▲' },
    { r: 4, c: 2, type: 'good', label: '◆' },
    // "Bad" moves - dim
    { r: 1, c: 6, type: 'bad', label: '◆' },
    { r: 5, c: 1, type: 'bad', label: '▲' },
    // Neutral
    { r: 3, c: 3, type: 'neutral', label: '■' },
    { r: 5, c: 5, type: 'neutral', label: '■' },
    { r: 2, c: 5, type: 'neutral', label: '●' },
  ]

  const CELL = 52

  return (
    <div
      ref={boardRef}
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-opacity duration-1000"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Label */}
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <div style={{ fontSize: '10px', color: '#00A19D', letterSpacing: '0.25em', textTransform: 'uppercase', fontFamily: 'monospace', marginBottom: '6px' }}>
          Every position is a decision
        </div>
        <div style={{ fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: '900', color: '#fff', letterSpacing: '-0.03em' }}>
          Football is chess.
        </div>
      </div>

      {/* Board */}
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SIZE},${CELL}px)`, gridTemplateRows: `repeat(${SIZE},${CELL}px)`, border: '1px solid rgba(0,161,157,0.15)' }}>
          {cells.map(({ r, c, isDark }) => (
            <div key={`${r}${c}`} style={{
              width: CELL, height: CELL,
              background: isDark ? 'rgba(0,161,157,0.04)' : 'rgba(255,255,255,0.015)',
              border: '1px solid rgba(0,161,157,0.06)',
            }}/>
          ))}
        </div>
        {/* Pieces */}
        {pieces.map((p, i) => (
          <div
            key={i}
            className="chess-piece"
            style={{
              position: 'absolute',
              left: p.c * CELL + CELL/2,
              top: p.r * CELL + CELL/2,
              transform: 'translate(-50%,-50%)',
              fontSize: '20px',
              opacity: 0,
              color: p.type === 'good' ? '#00A19D' : p.type === 'bad' ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.3)',
              textShadow: p.type === 'good' ? '0 0 20px rgba(0,161,157,0.6)' : 'none',
              filter: p.type === 'bad' ? 'blur(0.5px)' : 'none',
              transition: 'all 0.3s ease',
            }}
          >
            {p.label}
          </div>
        ))}
        {/* Pass lines between good pieces */}
        <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          width={SIZE * CELL} height={SIZE * CELL}>
          <line x1={3*CELL+CELL/2} y1={2*CELL+CELL/2} x2={5*CELL+CELL/2} y2={3*CELL+CELL/2}
            stroke="rgba(0,161,157,0.25)" strokeWidth="1" strokeDasharray="4 3"/>
          <line x1={5*CELL+CELL/2} y1={3*CELL+CELL/2} x2={2*CELL+CELL/2} y2={4*CELL+CELL/2}
            stroke="rgba(0,161,157,0.15)" strokeWidth="1" strokeDasharray="4 3"/>
        </svg>
      </div>
    </div>
  )
}

// ─── TACTICAL LINES SCENE ─────────────────────────────────────────────────────
function TacticalScene({ visible }) {
  const svgRef = useRef(null)

  useEffect(() => {
    if (!visible || !svgRef.current) return
    const lines = svgRef.current.querySelectorAll('.t-line')
    const dots = svgRef.current.querySelectorAll('.t-dot')
    gsap.fromTo(lines,
      { strokeDashoffset: 400 },
      { strokeDashoffset: 0, duration: 0.8, stagger: 0.12, ease: 'power2.inOut' }
    )
    gsap.fromTo(dots,
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(2)', delay: 0.5 }
    )
  }, [visible])

  const W = 600, H = 340
  // 4-3-3
  const players = [
    { x: 0.08, y: 0.50, id: 'GK' },
    { x: 0.22, y: 0.18, id: 'RB' }, { x: 0.22, y: 0.40, id: 'CB1' },
    { x: 0.22, y: 0.60, id: 'CB2' }, { x: 0.22, y: 0.82, id: 'LB' },
    { x: 0.44, y: 0.28, id: 'CM1' }, { x: 0.42, y: 0.50, id: 'CDM' },
    { x: 0.44, y: 0.72, id: 'CM2' },
    { x: 0.68, y: 0.15, id: 'RW' }, { x: 0.72, y: 0.50, id: 'ST' },
    { x: 0.68, y: 0.85, id: 'LW' },
  ]
  const passes = [
    ['GK','CB1'], ['CB1','CDM'], ['CDM','CM1'], ['CM1','ST'], ['ST','RW']
  ]
  const get = (id) => { const p = players.find(p => p.id === id); return p ? [p.x*W, p.y*H] : null }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-700"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ width: '80vw', maxWidth: '640px', maxHeight: '60vh' }}>
        {/* Pitch */}
        <rect x="10" y="10" width={W-20} height={H-20} stroke="rgba(0,161,157,0.12)" strokeWidth="1" fill="none" rx="2"/>
        <line x1={W/2} y1="10" x2={W/2} y2={H-10} stroke="rgba(0,161,157,0.08)" strokeWidth="0.8"/>
        <circle cx={W/2} cy={H/2} r="50" stroke="rgba(0,161,157,0.08)" strokeWidth="0.8" fill="none"/>
        <rect x="10" y={H*0.27} width="90" height={H*0.46} stroke="rgba(0,161,157,0.1)" strokeWidth="0.8" fill="none"/>
        <rect x={W-100} y={H*0.27} width="90" height={H*0.46} stroke="rgba(0,161,157,0.1)" strokeWidth="0.8" fill="none"/>
        {/* Pass lines */}
        {passes.map(([a, b], i) => {
          const pa = get(a), pb = get(b)
          if (!pa || !pb) return null
          const len = Math.hypot(pb[0]-pa[0], pb[1]-pa[1])
          return (
            <line key={i} className="t-line"
              x1={pa[0]} y1={pa[1]} x2={pb[0]} y2={pb[1]}
              stroke="rgba(0,161,157,0.45)" strokeWidth="1.2"
              strokeDasharray={`${len} ${len}`} strokeDashoffset={len}/>
          )
        })}
        {/* Players */}
        {players.map((p, i) => (
          <g key={i} className="t-dot" style={{ opacity: 0 }}>
            <circle cx={p.x*W} cy={p.y*H} r="12"
              fill="rgba(0,161,157,0.1)" stroke="rgba(0,161,157,0.5)" strokeWidth="1.2"/>
            <text x={p.x*W} y={p.y*H+1} textAnchor="middle" dominantBaseline="middle"
              fill="rgba(0,161,157,0.85)" fontSize="6" fontWeight="700" fontFamily="monospace">
              {p.id}
            </text>
          </g>
        ))}
        {/* Ball dot */}
        <circle cx={get('RW')?.[0] || 408} cy={get('RW')?.[1] || 51} r="6"
          fill="#fff" opacity="0.7"/>
      </svg>
    </div>
  )
}

// ─── MAIN CINEMATIC INTRO ─────────────────────────────────────────────────────
export default function CinematicIntro({ onEnterSite }) {
  const wrapRef       = useRef(null)
  const ballWrapRef   = useRef(null)
  const spotRef       = useRef(null)
  const line1Ref      = useRef(null)
  const line2Ref      = useRef(null)
  const scroll1Ref    = useRef(null)
  const scroll2Ref    = useRef(null)
  const scroll3Ref    = useRef(null)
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
  const [showChess,       setShowChess]          = useState(false)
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

      // ── OPENING: spotlight + ball appear ──────────────────────────────
      const openTL = gsap.timeline({ delay: 0.3 })

      // Spotlight brightens
      openTL.fromTo(spotRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2.5, ease: 'power2.inOut' }
      )
      // Ball materialises
      openTL.fromTo(
  ballWrapRef.current,
  {
    opacity: 0,
    scale: 0.3,
    y: 30,
  },
  {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 2,
    ease: "expo.out",
  },
  "-=1.5"
)
      // Slow float — separate tween after enter
      openTL.call(() => {
        gsap.to(ballWrapRef.current, {
    rotation:360,
    duration:25,
    repeat:-1,
    ease:"none"
})
      }, [], '+=0.2')

      // Line 1 appears
      openTL.fromTo(line1Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        '+=1.2'
      )

      // Pause, then line 2
      openTL.fromTo(line2Ref.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
        '+=1.6'
      )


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
        onUpdate: (self) => {
  const p = self.progress;

  gsap.to(ballWrapRef.current, {
    scale: 1 + p * 3,   // 1x → 4x
    duration: 0.1,
    ease: "none",
  });

  gsap.to(ballWrapRef.current, {
    y: -p * 300,
    duration: 0.1,
    ease: "none",
  });
}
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

      // Scene 3 — chess board
      ScrollTrigger.create({
        trigger: scroll3Ref.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
        onEnter: () => { setShowDashboard(false); setShowChess(true) },
        onLeaveBack: () => { setShowChess(false); setShowDashboard(true) }
      })

      // Scene 4 — minimal quote
      ScrollTrigger.create({
        trigger: scroll4Ref.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
        scrub: 0.6,
        onEnter: () => setShowChess(false),
        onUpdate: (self) => {
          if (headlineS4Ref.current) {
            const p = self.progress
            gsap.set(headlineS4Ref.current, {
              opacity: p < 0.1 ? p / 0.1 : 1,
            })
          }
        }
      })

      // Scene 5 — CTA
      ScrollTrigger.create({
        trigger: scroll5Ref.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
        onEnter: () => {
          gsap.fromTo(ctaRef.current?.querySelectorAll('.cta-item') || [],
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
          )
        }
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

      {/* ── OPENING SCENE (100vh, not pinned — scrolls away) ───────────── */}
      <section style={{
        position: 'relative', height: '100vh', background: "hidden",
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

        {/* Scroll cue */}
        <div style={{
          position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: 0.3,
          animation: 'float 3s ease-in-out infinite'
        }}>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, transparent, #536877)' }}/>
          <span style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#536877', fontFamily: 'monospace' }}>scroll</span>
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

      {/* ── SCENE 3: Chess board ─────────────────────────────────────────── */}
      <section ref={scroll3Ref} style={{ height: '100vh', position: 'relative', background: '#000', overflow: 'hidden' }}>
        <ChessBoard visible={showChess}/>
      </section>

      {/* ── SCENE 4: Minimal quote ───────────────────────────────────────── */}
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
    </div>
  )
}
