import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// More prominent pitch with visible markings
export default function PitchField({ className = '', opacity = 1 }) {
  const svgRef = useRef(null)

  useEffect(() => {
    const paths = svgRef.current?.querySelectorAll('.draw-path')
    if (!paths?.length) return

    gsap.fromTo(paths,
      { strokeDashoffset: 2000 },
      {
        strokeDashoffset: 0,
        duration: 2.5,
        ease: 'power2.inOut',
        stagger: 0.1,
        delay: 0.6
      }
    )
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 900 580"
      className={className}
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="pitchGlow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00A19D" stopOpacity="0.12" />
          <stop offset="60%" stopColor="#00A19D" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#00A19D" stopOpacity="0" />
        </radialGradient>
        {/* Faint turf stripes */}
        <pattern id="turf" x="0" y="0" width="60" height="580" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="30" height="580" fill="rgba(0,20,12,0.06)"/>
        </pattern>
      </defs>

      {/* Turf stripes */}
      <rect x="30" y="30" width="840" height="520" fill="url(#turf)" />

      {/* Ambient glow */}
      <ellipse cx="450" cy="290" rx="380" ry="240" fill="url(#pitchGlow2)" />

      {/* ── PITCH MARKINGS ── */}
      {/* Outer boundary */}
      <rect x="30" y="30" width="840" height="520"
        className="draw-path" stroke="rgba(0,161,157,0.28)" strokeWidth="1.5" fill="none"/>

      {/* Halfway line */}
      <line x1="450" y1="30" x2="450" y2="550"
        className="draw-path" stroke="rgba(0,161,157,0.22)" strokeWidth="1.2"/>

      {/* Centre circle */}
      <circle cx="450" cy="290" r="95"
        className="draw-path" stroke="rgba(0,161,157,0.2)" strokeWidth="1.2" fill="none"/>

      {/* Centre spot */}
      <circle cx="450" cy="290" r="4" fill="rgba(0,161,157,0.35)" />

      {/* ── LEFT SIDE ── */}
      {/* Penalty area */}
      <rect x="30" y="145" width="155" height="290"
        className="draw-path" stroke="rgba(0,161,157,0.22)" strokeWidth="1.2" fill="none"/>
      {/* 6-yard box */}
      <rect x="30" y="215" width="58" height="150"
        className="draw-path" stroke="rgba(0,161,157,0.15)" strokeWidth="1" fill="none"/>
      {/* Penalty arc */}
      <path d="M 185 195 A 72 72 0 0 1 185 385"
        className="draw-path" stroke="rgba(0,161,157,0.14)" strokeWidth="1" fill="none"/>
      {/* Penalty spot */}
      <circle cx="148" cy="290" r="3.5" fill="rgba(0,161,157,0.28)" />
      {/* Goal */}
      <rect x="16" y="240" width="14" height="100"
        className="draw-path" stroke="rgba(0,161,157,0.2)" strokeWidth="1" fill="rgba(0,161,157,0.03)"/>

      {/* ── RIGHT SIDE ── */}
      {/* Penalty area */}
      <rect x="715" y="145" width="155" height="290"
        className="draw-path" stroke="rgba(0,161,157,0.22)" strokeWidth="1.2" fill="none"/>
      {/* 6-yard box */}
      <rect x="812" y="215" width="58" height="150"
        className="draw-path" stroke="rgba(0,161,157,0.15)" strokeWidth="1" fill="none"/>
      {/* Penalty arc */}
      <path d="M 715 195 A 72 72 0 0 0 715 385"
        className="draw-path" stroke="rgba(0,161,157,0.14)" strokeWidth="1" fill="none"/>
      {/* Penalty spot */}
      <circle cx="752" cy="290" r="3.5" fill="rgba(0,161,157,0.28)" />
      {/* Goal */}
      <rect x="870" y="240" width="14" height="100"
        className="draw-path" stroke="rgba(0,161,157,0.2)" strokeWidth="1" fill="rgba(0,161,157,0.03)"/>

      {/* ── CORNER ARCS ── */}
      <path d="M 30 50 A 20 20 0 0 1 50 30" className="draw-path" stroke="rgba(0,161,157,0.18)" strokeWidth="1" fill="none"/>
      <path d="M 850 30 A 20 20 0 0 1 870 50" className="draw-path" stroke="rgba(0,161,157,0.18)" strokeWidth="1" fill="none"/>
      <path d="M 30 530 A 20 20 0 0 0 50 550" className="draw-path" stroke="rgba(0,161,157,0.18)" strokeWidth="1" fill="none"/>
      <path d="M 850 550 A 20 20 0 0 0 870 530" className="draw-path" stroke="rgba(0,161,157,0.18)" strokeWidth="1" fill="none"/>
    </svg>
  )
}
