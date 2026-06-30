import { useEffect, useRef } from 'react'

// ── SVG icons (100×100 viewBox, outline/doodle style) ────────────────────────

function Ball() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="43" stroke="currentColor" strokeWidth="3"/>
      <polygon points="50,23 65,35 59,53 41,53 35,35"
        stroke="currentColor" strokeWidth="2.5" fill="none"/>
      <line x1="50" y1="23" x2="50" y2="7"  stroke="currentColor" strokeWidth="2"/>
      <line x1="65" y1="35" x2="80" y2="26" stroke="currentColor" strokeWidth="2"/>
      <line x1="59" y1="53" x2="71" y2="67" stroke="currentColor" strokeWidth="2"/>
      <line x1="41" y1="53" x2="29" y2="67" stroke="currentColor" strokeWidth="2"/>
      <line x1="35" y1="35" x2="20" y2="26" stroke="currentColor" strokeWidth="2"/>
    </svg>
  )
}

function Boot() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 18 L22 62 Q22 74 34 77 L82 77 L82 67 L40 67 L40 18 Z"
        stroke="currentColor" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      <circle cx="48" cy="84" r="3.5" stroke="currentColor" strokeWidth="2"/>
      <circle cx="62" cy="84" r="3.5" stroke="currentColor" strokeWidth="2"/>
      <circle cx="76" cy="84" r="3.5" stroke="currentColor" strokeWidth="2"/>
      <line x1="27" y1="30" x2="39" y2="30" stroke="currentColor" strokeWidth="2"/>
      <line x1="27" y1="39" x2="39" y2="39" stroke="currentColor" strokeWidth="2"/>
      <line x1="27" y1="48" x2="39" y2="48" stroke="currentColor" strokeWidth="2"/>
    </svg>
  )
}

function Goal() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="8"  y1="22" x2="92" y2="22" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <line x1="8"  y1="22" x2="8"  y2="86" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <line x1="92" y1="22" x2="92" y2="86" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <line x1="24" y1="22" x2="24" y2="86" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6"/>
      <line x1="40" y1="22" x2="40" y2="86" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6"/>
      <line x1="56" y1="22" x2="56" y2="86" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6"/>
      <line x1="73" y1="22" x2="73" y2="86" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6"/>
      <line x1="8"  y1="44" x2="92" y2="44" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6"/>
      <line x1="8"  y1="66" x2="92" y2="66" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6"/>
    </svg>
  )
}

function Trophy() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 14 L70 14 L65 50 Q60 66 50 69 Q40 66 35 50 Z"
        stroke="currentColor" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      <path d="M30 14 Q10 14 12 36 Q14 52 30 46" stroke="currentColor" strokeWidth="2.5" fill="none"/>
      <path d="M70 14 Q90 14 88 36 Q86 52 70 46" stroke="currentColor" strokeWidth="2.5" fill="none"/>
      <line x1="50" y1="69" x2="50" y2="81" stroke="currentColor" strokeWidth="3"/>
      <line x1="33" y1="81" x2="67" y2="81" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <line x1="28" y1="89" x2="72" y2="89" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  )
}

function Flag() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="22" y1="8" x2="22" y2="92" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <path d="M22 8 L74 26 L22 44 Z"
        stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
    </svg>
  )
}

function Whistle() {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="52" r="22" stroke="currentColor" strokeWidth="3"/>
      <circle cx="38" cy="52" r="8"  stroke="currentColor" strokeWidth="2" opacity="0.5"/>
      <path d="M58 44 L80 28 L88 36 L66 52 Z"
        stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
      <path d="M76 12 Q88 8 86 22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </svg>
  )
}

const ICONS = { ball: Ball, boot: Boot, goal: Goal, trophy: Trophy, flag: Flag, whistle: Whistle }

// x/y in viewport %, size px, parallax = drift px per 100px scroll
const ITEMS = [
  { x:  2, y:  5,  size: 90,  type: 'ball',    opacity: 0.38, dur: '9s',  delay: '0s',    parallax: 0.012, color: '#fff',     glow: 'rgba(255,255,255,0.15)' },
  { x: 86, y: 10,  size: 70,  type: 'boot',    opacity: 0.32, dur: '12s', delay: '2.5s',  parallax: 0.022, color: '#fff',     glow: 'rgba(255,255,255,0.12)' },
  { x:  5, y: 38,  size: 65,  type: 'goal',    opacity: 0.30, dur: '7s',  delay: '1s',    parallax: 0.008, color: '#00A19D',  glow: 'rgba(0,161,157,0.25)'   },
  { x: 89, y: 44,  size: 80,  type: 'ball',    opacity: 0.28, dur: '14s', delay: '4s',    parallax: 0.018, color: '#fff',     glow: 'rgba(255,255,255,0.12)' },
  { x:  2, y: 72,  size: 68,  type: 'trophy',  opacity: 0.34, dur: '10s', delay: '3s',    parallax: 0.014, color: '#D4AF37',  glow: 'rgba(212,175,55,0.25)'  },
  { x: 85, y: 69,  size: 72,  type: 'boot',    opacity: 0.30, dur: '8s',  delay: '1.5s',  parallax: 0.020, color: '#fff',     glow: 'rgba(255,255,255,0.12)' },
  { x: 45, y:  1,  size: 55,  type: 'flag',    opacity: 0.28, dur: '11s', delay: '5s',    parallax: 0.006, color: '#fff',     glow: 'rgba(255,255,255,0.10)' },
  { x: 52, y: 89,  size: 78,  type: 'ball',    opacity: 0.32, dur: '13s', delay: '2s',    parallax: 0.016, color: '#fff',     glow: 'rgba(255,255,255,0.12)' },
  { x: 16, y: 88,  size: 60,  type: 'goal',    opacity: 0.26, dur: '9s',  delay: '6s',    parallax: 0.010, color: '#00A19D',  glow: 'rgba(0,161,157,0.20)'   },
  { x: 77, y: 86,  size: 62,  type: 'trophy',  opacity: 0.28, dur: '15s', delay: '3.5s',  parallax: 0.024, color: '#D4AF37',  glow: 'rgba(212,175,55,0.20)'  },
  { x: 30, y: 52,  size: 48,  type: 'flag',    opacity: 0.24, dur: '6s',  delay: '7s',    parallax: 0.005, color: '#fff',     glow: 'rgba(255,255,255,0.08)' },
  { x: 67, y: 25,  size: 55,  type: 'ball',    opacity: 0.24, dur: '16s', delay: '8s',    parallax: 0.020, color: '#fff',     glow: 'rgba(255,255,255,0.10)' },
  { x: 12, y: 15,  size: 58,  type: 'whistle', opacity: 0.28, dur: '11s', delay: '4.5s',  parallax: 0.015, color: '#fff',     glow: 'rgba(255,255,255,0.10)' },
  { x: 76, y: 54,  size: 56,  type: 'whistle', opacity: 0.24, dur: '8s',  delay: '9s',    parallax: 0.009, color: '#fff',     glow: 'rgba(255,255,255,0.08)' },
]

export default function FootballDoodles() {
  // Two refs per item: outer for scroll parallax, inner carries CSS animation
  const outerRefs = useRef(ITEMS.map(() => null))

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      outerRefs.current.forEach((el, i) => {
        if (el) el.style.transform = `translateY(${y * ITEMS[i].parallax}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <style>{`
        @keyframes doodle-float {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-13px); }
        }
        @keyframes doodle-spin-float {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-11px) rotate(14deg); }
        }
      `}</style>

      <div style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 110,
        overflow: 'hidden',
      }}>
        {ITEMS.map((item, i) => {
          const Icon = ICONS[item.type]
          const spin = item.type === 'ball'
          return (
            /* Outer div — receives scroll parallax via JS transform */
            <div
              key={i}
              ref={el => { outerRefs.current[i] = el }}
              style={{
                position: 'absolute',
                left: `${item.x}%`,
                top: `${item.y}%`,
                willChange: 'transform',
              }}
            >
              {/* Inner div — CSS float/spin animation, separate from outer transform */}
              <div style={{
                width: item.size,
                height: item.size,
                opacity: item.opacity,
                color: item.color,
                filter: `drop-shadow(0 0 10px ${item.glow})`,
                animation: `${spin ? 'doodle-spin-float' : 'doodle-float'} ${item.dur} ease-in-out ${item.delay} infinite`,
              }}>
                <Icon />
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
