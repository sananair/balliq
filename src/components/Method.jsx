import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    step: 'I',
    title: 'Watch',
    sub: 'Like an analyst',
    body: 'Every module starts with curated match footage. You\'re not watching to be entertained — you\'re learning to see what others miss.',
    visual: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-40 h-28 border border-[#00A19D]/20 rounded-sm overflow-hidden bg-[#0F1419]">
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-px opacity-30">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[#00A19D]/10" />
            ))}
          </div>
          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-[#00A19D]/40 flex items-center justify-center">
              <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-[#00A19D] ml-1" />
            </div>
          </div>
          {/* Timeline */}
          <div className="absolute bottom-2 left-2 right-2 h-1 bg-white/10 rounded-full">
            <div className="h-full w-2/5 bg-[#00A19D] rounded-full" />
          </div>
          {/* Annotation dot */}
          <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
        </div>
      </div>
    )
  },
  {
    step: 'II',
    title: 'Decode',
    sub: 'The tactical layer',
    body: 'Pause. Annotate. Understand WHY. Each frame is a puzzle. BallIQ gives you the framework to break down every movement, shape, and trigger.',
    visual: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-44 h-32">
          <svg viewBox="0 0 176 128" className="w-full h-full" fill="none">
            {/* Pitch area */}
            <rect x="8" y="8" width="160" height="112" stroke="rgba(0,161,157,0.2)" strokeWidth="1" rx="2"/>
            {/* Players as dots */}
            {[
              [40, 30], [80, 20], [120, 30],
              [30, 64], [80, 64], [130, 64],
              [50, 100], [80, 90], [110, 100]
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="5" fill="rgba(0,161,157,0.15)" stroke="rgba(0,161,157,0.6)" strokeWidth="1"/>
              </g>
            ))}
            {/* Movement arrows */}
            <path d="M80 64 L120 40" stroke="rgba(212,175,55,0.5)" strokeWidth="1" strokeDasharray="3 2" markerEnd="url(#ah)"/>
            <path d="M80 64 L40 90" stroke="rgba(212,175,55,0.3)" strokeWidth="1" strokeDasharray="3 2"/>
            <defs>
              <marker id="ah" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
                <polygon points="0 0, 4 2, 0 4" fill="rgba(212,175,55,0.5)"/>
              </marker>
            </defs>
            {/* Space highlight */}
            <ellipse cx="120" cy="50" rx="18" ry="14" fill="rgba(0,161,157,0.06)" stroke="rgba(0,161,157,0.2)" strokeWidth="1" strokeDasharray="3 2"/>
          </svg>
          {/* Label */}
          <div className="absolute top-2 right-2 text-[9px] font-mono text-[#D4AF37]/70 tracking-wider">SPACE IDENTIFIED</div>
        </div>
      </div>
    )
  },
  {
    step: 'III',
    title: 'Test',
    sub: 'Your understanding',
    body: 'Scenario-based challenges put you in the coach\'s seat. Make decisions. Predict outcomes. Receive expert-level feedback.',
    visual: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="w-44 space-y-2">
          {[
            { q: 'Press now?', selected: true, correct: true },
            { q: 'Hold shape', selected: false, correct: false },
            { q: 'Drop back', selected: false, correct: false },
          ].map((opt, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 px-3 py-2 rounded-sm border text-xs font-medium transition-all ${
                opt.selected
                  ? 'border-[#00A19D]/50 bg-[#00A19D]/10 text-white'
                  : 'border-white/5 bg-white/2 text-[#536877]'
              }`}
            >
              <div className={`w-3 h-3 rounded-full border flex items-center justify-center flex-shrink-0 ${
                opt.selected ? 'border-[#00A19D]' : 'border-[#536877]'
              }`}>
                {opt.selected && <div className="w-1.5 h-1.5 rounded-full bg-[#00A19D]" />}
              </div>
              {opt.q}
              {opt.selected && (
                <span className="ml-auto text-[#00A19D] text-[10px]">✓ Correct</span>
              )}
            </div>
          ))}
          <div className="text-[10px] text-[#91A3B1] mt-3 pt-2 border-t border-white/5">
            High press was optimal — opponent GK ball-watching
          </div>
        </div>
      </div>
    )
  },
  {
    step: 'IV',
    title: 'Apply',
    sub: 'The real difference',
    body: 'Intelligence without application is wasted. Each session closes with practical cues you can take directly to your next game or coaching session.',
    visual: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="w-40 space-y-3">
          {[
            { label: 'Pattern recognition', pct: 87 },
            { label: 'Press triggers', pct: 71 },
            { label: 'Spatial reads', pct: 94 },
          ].map(({ label, pct }, i) => (
            <div key={i}>
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-[#91A3B1]">{label}</span>
                <span className="text-[#00A19D] font-mono">{pct}%</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#00A19D] to-[#D4AF37]"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ))}
          <div className="pt-2 text-[10px] text-[#536877]">After 4 weeks training</div>
        </div>
      </div>
    )
  }
]

export default function Method() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const stepsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: headingRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(headingRef.current.querySelectorAll('.anim'),
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }
          )
        },
        once: true
      })

      stepsRef.current.filter(Boolean).forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(step,
              { opacity: 0, x: -40 },
              { opacity: 1, x: 0, duration: 0.8, delay: i * 0.05, ease: 'power3.out' }
            )
          },
          once: true
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="method" className="relative py-32 lg:py-40">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#0F1419] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0F1419] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="mb-24 text-center max-w-3xl mx-auto">
          <div className="anim opacity-0 section-eyebrow mb-4">The BallIQ Method</div>
          <h2 className="anim opacity-0 display-lg text-white mb-5">
            Four steps to a{' '}
            <span className="text-gradient">sharper football mind.</span>
          </h2>
          <p className="anim opacity-0 text-[#91A3B1] leading-relaxed">
            Every lesson is engineered around a proven learning cycle. Not passive consumption — active, deliberate intelligence training.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              ref={el => stepsRef.current[i] = el}
              className="opacity-0 group bg-[#1B232C] border border-white/5 rounded-sm overflow-hidden card-hover"
              data-hover
            >
              <div className="grid grid-cols-[1fr_1fr] h-full min-h-[200px] lg:min-h-[220px]">
                {/* Left: content */}
                <div className="p-6 lg:p-7 flex flex-col justify-between border-r border-white/5">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl font-black text-[#00A19D]/15 font-mono leading-none">{step.step}</span>
                    </div>
                    <h3 className="text-white font-bold text-xl mb-1">{step.title}</h3>
                    <p className="text-[#00A19D] text-xs font-semibold tracking-wide uppercase mb-3">{step.sub}</p>
                    <p className="text-[#91A3B1] text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>

                {/* Right: visual */}
                <div className="bg-[#0F1419]/50 flex items-center justify-center p-4">
                  {step.visual}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
