import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FormationCard from './FormationCard'

gsap.registerPlugin(ScrollTrigger)

const modules = [
  {
    id: 'M01',
    category: 'Foundation',
    title: 'The Tactical Mind',
    description: 'How elite players process the game differently. Build your mental model from the ground up.',
    duration: '4 lessons',
    level: 'Beginner',
    accent: '#00A19D',
    topics: ['Football IQ framework', 'How coaches think', 'Pattern recognition', 'Mental maps']
  },
  {
    id: 'M02',
    category: 'Positioning',
    title: 'Defensive Shape Mastery',
    description: 'Understand why teams defend in blocks, lines, and zones — and how to exploit or maintain them.',
    duration: '6 lessons',
    level: 'Intermediate',
    accent: '#D4AF37',
    topics: ['4-4-2 low block', 'Man-to-man vs zonal', 'Pressing traps', 'Compactness principles']
  },
  {
    id: 'M03',
    category: 'Vision',
    title: 'Scanning & Awareness',
    description: 'Elite midfielders scan 0.5 seconds before receiving. Learn the techniques behind their vision.',
    duration: '5 lessons',
    level: 'Intermediate',
    accent: '#00A19D',
    topics: ['Pre-scan mechanics', 'Head movement patterns', 'Body orientation', 'Half-turn technique']
  },
  {
    id: 'M04',
    category: 'Decision Making',
    title: 'Speed of Thought',
    description: 'Reduce decision time from seconds to milliseconds. Train recognition, not reaction.',
    duration: '7 lessons',
    level: 'Advanced',
    accent: '#D4AF37',
    topics: ['Recognition-primed decisions', 'Option A/B/C pre-loading', 'Pressure mapping', 'Elite case studies']
  },
  {
    id: 'M05',
    category: 'Analysis',
    title: 'Breaking Down Footage',
    description: 'Watch matches the way analysts and coaches do. Every frame tells a tactical story.',
    duration: '8 lessons',
    level: 'Advanced',
    accent: '#00A19D',
    topics: ['Tagging events', 'Phase analysis', 'Transition moments', 'Set piece breakdowns']
  },
]

function ModuleCard({ mod, index, isActive, onClick }) {
  const cardRef = useRef(null)

  return (
    <div
      ref={cardRef}
      className={`relative cursor-pointer transition-all duration-500 ${
        isActive ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
      onClick={() => onClick(index)}
      data-hover
    >
      <div
        className={`h-full bg-[#1B232C] border rounded-sm p-6 lg:p-7 card-hover overflow-hidden transition-all duration-500 ${
          isActive
            ? 'border-[#00A19D]/30 shadow-[0_0_40px_rgba(0,161,157,0.08)]'
            : 'border-white/5'
        }`}
      >
        {/* Top */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <span className="text-[10px] font-mono text-[#536877] tracking-widest">{mod.id}</span>
            <div className="mt-1 text-[10px] font-semibold tracking-wider uppercase" style={{ color: mod.accent }}>
              {mod.category}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#536877] font-medium bg-white/5 px-2.5 py-1 rounded-full">
              {mod.level}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-white font-bold text-xl mb-3 leading-tight">{mod.title}</h3>
        <p className="text-[#91A3B1] text-sm leading-relaxed mb-5">{mod.description}</p>

        {/* Expanded content */}
        <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="border-t border-white/5 pt-5 mb-5">
            <div className="text-[10px] text-[#536877] tracking-wider uppercase mb-3">What you'll learn</div>
            <div className="grid grid-cols-2 gap-2">
              {mod.topics.map((topic, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: mod.accent }} />
                  <span className="text-xs text-[#91A3B1]">{topic}</span>
                </div>
              ))}
            </div>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
            style={{ color: mod.accent }}
          >
            Start module
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Bottom */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
          <span className="text-[11px] text-[#536877] font-medium">{mod.duration}</span>
          <div className={`w-5 h-5 rounded-full border transition-all duration-300 flex items-center justify-center ${
            isActive ? 'border-[#00A19D] bg-[#00A19D]/10' : 'border-white/10'
          }`}>
            <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              isActive ? 'bg-[#00A19D]' : 'bg-transparent'
            }`} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Modules() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const gridRef = useRef(null)
  const [activeModule, setActiveModule] = useState(0)

  const handleClick = (i) => setActiveModule(i === activeModule ? -1 : i)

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

      ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(gridRef.current.querySelectorAll('[data-card]'),
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
          )
        },
        once: true
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="modules" className="relative py-32 lg:py-40">
      <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-[#00A19D] opacity-5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="mb-16">
          <div className="anim opacity-0 section-eyebrow mb-4">Training Modules</div>
          <div className="flex items-end justify-between gap-8 flex-wrap mb-10">
            <h2 className="anim opacity-0 display-lg text-white max-w-lg">
              A curriculum built for{' '}
              <span className="text-gradient">serious minds.</span>
            </h2>
            <p className="anim opacity-0 text-[#91A3B1] max-w-sm text-sm leading-relaxed">
              Every module is grounded in real coaching principles, elite match footage,
              and the science of expert decision-making. Click a module to explore.
            </p>
          </div>

          {/* Formation cards - visual anchor for football identity */}
          <div className="anim opacity-0 flex items-center gap-2 overflow-x-auto pb-2">
            <span className="text-[10px] text-[#536877] font-mono tracking-widest uppercase whitespace-nowrap mr-2 flex-shrink-0">
              Covered formations
            </span>
            {['4-3-3', '4-4-2', '3-5-2'].map((f) => (
              <FormationCard
                key={f}
                formation={f}
                active={f === '4-3-3'}
              />
            ))}
            <div className="flex items-center gap-2 ml-2 pl-4 border-l border-white/5 flex-shrink-0">
              <span className="text-[#536877] text-xs">+14 more</span>
            </div>
          </div>
        </div>

        {/* Module grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4 auto-rows-auto"
        >
          {modules.map((mod, i) => (
            <div key={i} data-card className="opacity-0" style={{
              gridColumn: activeModule === i ? 'span 2' : 'span 1'
            }}>
              <ModuleCard
                mod={mod}
                index={i}
                isActive={activeModule === i}
                onClick={handleClick}
              />
            </div>
          ))}
        </div>

        {/* View all */}
        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-3 px-8 py-3.5 border border-white/10 hover:border-[#00A19D]/40 text-[#91A3B1] hover:text-white font-medium text-sm rounded-sm transition-all duration-300"
            data-hover
          >
            View all 40+ modules
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
