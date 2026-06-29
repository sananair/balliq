import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PassingPattern from './PassingPattern'

gsap.registerPlugin(ScrollTrigger)

function MarqueeTrack({ items, direction = 1, speed = 40 }) {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const totalWidth = track.scrollWidth / 2
    gsap.to(track, {
      x: direction > 0 ? -totalWidth : 0,
      duration: totalWidth / speed,
      ease: 'none',
      repeat: -1,
      from: direction > 0 ? { x: 0 } : { x: -totalWidth }
    })
  }, [direction, speed])

  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden">
      <div ref={trackRef} className="flex items-center gap-0 whitespace-nowrap will-change-transform">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="text-[#91A3B1]/25 text-sm font-medium tracking-[0.18em] uppercase px-6 py-3">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#00A19D]/25 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const sectionRef = useRef(null)
  const statementRef = useRef(null)
  const patternRef = useRef(null)

  const row1 = ['Tactical IQ', 'Spatial Awareness', 'Decision Making', 'Press Triggers', 'Defensive Shapes', 'False 9', 'High Block', 'Low Block', 'Gegenpressing', 'Ball Retention']
  const row2 = ['Positional Play', 'Transition Phases', 'Set Piece Analysis', 'Width & Depth', 'Third Man Runs', 'Blind Side Runs', 'Defensive Compactness', 'Attacking Overloads']

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: statementRef.current,
        start: 'top 75%',
        onEnter: () => {
          const lines = statementRef.current?.querySelectorAll('.statement-line')
          gsap.fromTo(lines,
            { opacity: 0, y: 60, skewY: 2 },
            { opacity: 1, y: 0, skewY: 0, duration: 1, stagger: 0.15, ease: 'power4.out' }
          )
        },
        once: true
      })

      ScrollTrigger.create({
        trigger: patternRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(patternRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.5, ease: 'power2.out' }
          )
        },
        once: true
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Top/bottom borders */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00A19D]/20 to-transparent" />

      {/* Passing pattern background */}
      <div ref={patternRef} className="absolute inset-0 flex items-center justify-center opacity-0 pointer-events-none">
        <PassingPattern className="w-full max-w-4xl opacity-60" />
      </div>

      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[200px] rounded-full bg-[#00A19D] opacity-[0.04] blur-[80px]" />
      </div>

      {/* Statement */}
      <div ref={statementRef} className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 relative z-10 overflow-hidden">
        <div className="max-w-5xl">
          <p className="statement-line opacity-0 display-md text-white leading-snug">
            The best players in the world don't
          </p>
          <p className="statement-line opacity-0 display-md leading-snug">
            <span className="text-[#536877]">think harder</span>
            <span className="text-white"> — they </span>
            <span className="text-gradient">think differently.</span>
          </p>
          <p className="statement-line opacity-0 display-md text-[#536877] leading-snug">
            BallIQ teaches you how.
          </p>
        </div>
      </div>

      {/* Marquee rows */}
      <div className="relative z-10 space-y-0">
        <div className="border-y border-white/5 py-2">
          <MarqueeTrack items={row1} direction={1} speed={35} />
        </div>
        <div className="border-b border-white/5 py-2">
          <MarqueeTrack items={row2} direction={-1} speed={30} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00A19D]/20 to-transparent" />
    </section>
  )
}
