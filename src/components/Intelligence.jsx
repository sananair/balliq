import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeatmapViz from './HeatmapViz'

gsap.registerPlugin(ScrollTrigger)

// Formation mini-diagram icon
function FormationIcon({ color }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      {/* 4-3-3 dots */}
      {/* GK */}
      <circle cx="6"  cy="24" r="2.5" fill={color} opacity="0.8"/>
      {/* Back 4 */}
      <circle cx="14" cy="12" r="2.5" fill={color} opacity="0.7"/>
      <circle cx="14" cy="20" r="2.5" fill={color} opacity="0.7"/>
      <circle cx="14" cy="28" r="2.5" fill={color} opacity="0.7"/>
      <circle cx="14" cy="36" r="2.5" fill={color} opacity="0.7"/>
      {/* Mid 3 */}
      <circle cx="26" cy="15" r="2.5" fill={color} opacity="0.85"/>
      <circle cx="26" cy="24" r="2.5" fill={color} opacity="0.85"/>
      <circle cx="26" cy="33" r="2.5" fill={color} opacity="0.85"/>
      {/* Front 3 */}
      <circle cx="38" cy="12" r="2.5" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9"/>
      <circle cx="38" cy="24" r="2.5" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9"/>
      <circle cx="38" cy="36" r="2.5" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9"/>
      {/* Connectors */}
      <path d="M14 20 L26 15 M14 24 L26 24 M14 28 L26 33" stroke={color} strokeWidth="0.6" opacity="0.3"/>
      <path d="M26 15 L38 12 M26 24 L38 24 M26 33 L38 36" stroke={color} strokeWidth="0.6" opacity="0.3"/>
    </svg>
  )
}

// Space/channel icon
function SpaceIcon({ color }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      {/* Penalty area */}
      <rect x="6" y="10" width="36" height="28" stroke={color} strokeWidth="1" opacity="0.25" rx="1"/>
      {/* Highlighted channel/space */}
      <rect x="18" y="10" width="12" height="28" fill={color} opacity="0.08" rx="1"/>
      <rect x="18" y="10" width="12" height="28" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" opacity="0.4" rx="1"/>
      {/* Players blocking other zones */}
      <circle cx="10" cy="18" r="3.5" fill={color} opacity="0.3"/>
      <circle cx="10" cy="30" r="3.5" fill={color} opacity="0.3"/>
      <circle cx="38" cy="18" r="3.5" fill={color} opacity="0.3"/>
      <circle cx="38" cy="30" r="3.5" fill={color} opacity="0.3"/>
      {/* Arrow into space */}
      <path d="M24 36 L24 22" stroke={color} strokeWidth="1.2" strokeLinecap="round" markerEnd="none" opacity="0.8"/>
      <polygon points="24,18 21,23 27,23" fill={color} opacity="0.8"/>
      {/* SPACE label */}
      <text x="24" y="27" textAnchor="middle" fontSize="4" fill={color} fontFamily="monospace" opacity="0.5">SPACE</text>
    </svg>
  )
}

// Decision tree / options icon - football context
function DecisionIcon({ color }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      {/* Player with ball */}
      <circle cx="14" cy="24" r="4" stroke={color} strokeWidth="1.2" opacity="0.8"/>
      {/* Three options branching */}
      <path d="M18 24 L30 14" stroke={color} strokeWidth="1" strokeDasharray="2 1.5" opacity="0.6"/>
      <path d="M18 24 L32 24" stroke={color} strokeWidth="1.2" opacity="0.9"/>
      <path d="M18 24 L30 34" stroke={color} strokeWidth="1" strokeDasharray="2 1.5" opacity="0.6"/>
      {/* Option targets */}
      <circle cx="34" cy="14" r="3" stroke={color} strokeWidth="1" opacity="0.5" strokeDasharray="2 1"/>
      <circle cx="36" cy="24" r="3.5" fill={color} opacity="0.2" stroke={color} strokeWidth="1.2" opacity="0.9"/>
      <circle cx="34" cy="34" r="3" stroke={color} strokeWidth="1" opacity="0.5" strokeDasharray="2 1"/>
      {/* Best option checkmark */}
      <path d="M34 22 L36 24 L40 20" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.9"/>
    </svg>
  )
}

// Defensive shape / block icon
function BlockIcon({ color }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      {/* Pitch half */}
      <rect x="4" y="8" width="40" height="32" stroke={color} strokeWidth="0.8" opacity="0.2" rx="1"/>
      {/* Midfield line */}
      <line x1="4" y1="24" x2="44" y2="24" stroke={color} strokeWidth="0.6" opacity="0.15"/>
      {/* Mid block - 4-4 compact shape */}
      <rect x="10" y="16" width="28" height="16" fill={color} opacity="0.06" rx="1"/>
      <rect x="10" y="16" width="28" height="16" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" opacity="0.3" rx="1"/>
      {/* Defenders - row */}
      {[14,21,28,35].map(x => (
        <circle key={x} cx={x} cy="30" r="2.5" fill={color} opacity="0.7"/>
      ))}
      {/* Midfielders - row */}
      {[14,21,28,35].map(x => (
        <circle key={x} cx={x} cy="21" r="2.5" stroke={color} strokeWidth="1" fill="none" opacity="0.6"/>
      ))}
    </svg>
  )
}

// Scanning / vision icon
function ScanIcon({ color }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      {/* Player head circle */}
      <circle cx="24" cy="28" r="6" stroke={color} strokeWidth="1.2" opacity="0.8"/>
      {/* Scan arc / field of vision */}
      <path d="M 10 12 Q 24 4 38 12" stroke={color} strokeWidth="1" opacity="0.4" strokeDasharray="2 2"/>
      {/* Vision cone */}
      <path d="M24 22 L10 10 M24 22 L38 10" stroke={color} strokeWidth="0.8" opacity="0.35"/>
      {/* Scan dots - positions player has checked */}
      <circle cx="12" cy="13" r="2" fill={color} opacity="0.5"/>
      <circle cx="24" cy="8"  r="2" fill={color} opacity="0.7"/>
      <circle cx="36" cy="13" r="2" fill={color} opacity="0.5"/>
      {/* Active scan indicator */}
      <path d="M14 18 A14 14 0 0 1 34 18" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.8"/>
    </svg>
  )
}

// Match analysis - timeline/footage icon
function AnalysisIcon({ color }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      {/* Screen/monitor */}
      <rect x="4" y="8" width="40" height="26" rx="2" stroke={color} strokeWidth="1.2" opacity="0.7"/>
      {/* Pitch minimap inside */}
      <rect x="7" y="11" width="34" height="20" fill={color} opacity="0.04" rx="1"/>
      <line x1="24" y1="11" x2="24" y2="31" stroke={color} strokeWidth="0.6" opacity="0.2"/>
      <circle cx="24" cy="21" r="5" stroke={color} strokeWidth="0.6" opacity="0.2" fill="none"/>
      {/* Player dots on screen */}
      <circle cx="14" cy="18" r="2" fill={color} opacity="0.6"/>
      <circle cx="34" cy="18" r="2" fill={color} opacity="0.6"/>
      <circle cx="24" cy="25" r="2" fill={color} opacity="0.8"/>
      {/* Annotation line */}
      <path d="M24 25 L30 20" stroke={color} strokeWidth="0.8" strokeDasharray="1.5 1" opacity="0.5"/>
      {/* Timeline bar at bottom */}
      <rect x="4" y="36" width="40" height="4" rx="1" fill={color} opacity="0.08"/>
      <rect x="4" y="36" width="16" height="4" rx="1" fill={color} opacity="0.3"/>
      <circle cx="20" cy="38" r="3" fill={color} opacity="0.7"/>
      {/* Timestamp */}
      <text x="24" y="42" fontSize="4" fill={color} fontFamily="monospace" opacity="0.4">65'</text>
    </svg>
  )
}

const pillars = [
  {
    num: '01',
    title: 'Tactical Intelligence',
    desc: 'Decode formations, press triggers, and defensive shapes the way Guardiola and Klopp do — before the ball is played.',
    color: '#00A19D',
    icon: (color) => <FormationIcon color={color} />,
    badge: '4-3-3 · 4-4-2 · 3-5-2',
  },
  {
    num: '02',
    title: 'Spatial Awareness',
    desc: 'Learn to read the space others can\'t see — the gaps, the channels, and the pockets where the game is really decided.',
    color: '#D4AF37',
    icon: (color) => <SpaceIcon color={color} />,
    badge: 'Channels · Pockets · Zones',
    heatmap: true,
  },
  {
    num: '03',
    title: 'Decision Making',
    desc: 'Elite players make better decisions under pressure. Train your mental model to process options in fractions of a second.',
    color: '#00A19D',
    icon: (color) => <DecisionIcon color={color} />,
    badge: 'Option A · B · C',
  },
  {
    num: '04',
    title: 'Positioning & Shape',
    desc: 'Master the science of defensive compactness and attacking width — the principles that define every elite team\'s structure.',
    color: '#D4AF37',
    icon: (color) => <BlockIcon color={color} />,
    badge: 'Block · Press · Expand',
  },
  {
    num: '05',
    title: 'Scanning & Vision',
    desc: 'Elite midfielders scan 0.5 seconds before receiving. Learn the head-movement techniques behind their vision.',
    color: '#00A19D',
    icon: (color) => <ScanIcon color={color} />,
    badge: 'Pre-scan · Half-turn',
  },
  {
    num: '06',
    title: 'Match Analysis',
    desc: 'Break down footage the way professional analysts do. Identify transitions, press triggers, and tactical tendencies.',
    color: '#D4AF37',
    icon: (color) => <AnalysisIcon color={color} />,
    badge: 'Phase · Transition · Set',
  }
]

export default function Intelligence() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: headingRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(headingRef.current.querySelectorAll('.anim-in'),
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }
          )
        },
        once: true
      })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 60%',
        onEnter: () => {
          gsap.fromTo(cardsRef.current.filter(Boolean),
            { opacity: 0, y: 50, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out' }
          )
        },
        once: true
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="intelligence" className="relative py-32 lg:py-40">
      {/* Ambient */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-[#D4AF37] opacity-[0.04] blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="mb-20">
          <div className="anim-in opacity-0 section-eyebrow mb-4">Six Dimensions of Football IQ</div>
          <div className="flex items-end justify-between gap-8 flex-wrap">
            <h2 className="anim-in opacity-0 display-lg text-white max-w-xl">
              Intelligence is the{' '}
              <span className="text-gradient-gold">invisible skill</span>{' '}
              they don't teach.
            </h2>
            <p className="anim-in opacity-0 text-[#91A3B1] max-w-sm text-base leading-relaxed">
              Physical ability gets you on the pitch. Tactical intelligence keeps you there —
              and separates average from elite.
            </p>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="opacity-0 group relative bg-[#1B232C] border border-white/5 rounded-sm card-hover cursor-default overflow-hidden"
              data-hover
            >
              {/* Number watermark */}
              <div
                className="absolute -top-3 -right-1 text-[88px] font-black leading-none select-none pointer-events-none group-hover:opacity-[0.12] transition-opacity duration-500"
                style={{ color: pillar.color, opacity: 0.05 }}
              >
                {pillar.num}
              </div>

              <div className="p-6 lg:p-7">
                {/* Top row */}
                <div className="flex items-start justify-between mb-5">
                  <div style={{ color: pillar.color }}>
                    {pillar.icon(pillar.color)}
                  </div>
                  <span className="text-[10px] font-mono text-[#536877] tracking-widest">
                    {pillar.num}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-white font-bold text-lg mb-2.5 leading-snug">
                  {pillar.title}
                </h3>

                {/* Football-specific badge */}
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: pillar.color }} />
                  <span className="text-[9px] font-mono tracking-wider" style={{ color: `${pillar.color}80` }}>
                    {pillar.badge}
                  </span>
                </div>

                <p className="text-[#91A3B1] text-sm leading-relaxed">
                  {pillar.desc}
                </p>

                {/* Heatmap for spatial awareness card */}
                {pillar.heatmap && (
                  <div className="mt-4 rounded-sm overflow-hidden opacity-70 group-hover:opacity-100 transition-opacity duration-400">
                    <HeatmapViz className="w-full h-16" />
                  </div>
                )}

                {/* Bottom action */}
                <div className="mt-5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-semibold tracking-wide" style={{ color: pillar.color }}>
                    Explore module
                  </span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ color: pillar.color }}>
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Left accent bar */}
              <div
                className="absolute left-0 top-6 bottom-6 w-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(to bottom, transparent, ${pillar.color}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
