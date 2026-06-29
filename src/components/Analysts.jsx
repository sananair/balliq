import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function CountUp({ target, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 80%',
      onEnter: () => {
        if (started.current) return
        started.current = true
        const obj = { val: 0 }
        const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ''))
        gsap.to(obj, {
          val: numericTarget,
          duration,
          ease: 'power2.out',
          onUpdate: () => setCount(Math.round(obj.val))
        })
      },
      once: true
    })
  }, [target, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const stats = [
  { n: '2400', suffix: '+', label: 'Analysts trained', sub: 'across 40+ countries' },
  { n: '40', suffix: '+', label: 'Training modules', sub: 'updated quarterly' },
  { n: '94', suffix: '%', label: 'Completion rate', sub: 'vs 15% industry avg' },
  { n: '4.9', suffix: '/5', label: 'Average rating', sub: 'from verified learners' },
]

const testimonials = [
  {
    quote: "BallIQ changed how I watch football entirely. I went from passive viewer to active analyst in six weeks.",
    name: 'Marcus T.',
    role: 'Semi-pro midfielder, Germany',
    initials: 'MT',
    color: '#00A19D'
  },
  {
    quote: "The spatial awareness module alone is worth the entire subscription. I coach U17s now and use it every session.",
    name: 'Priya S.',
    role: 'Youth coach, India',
    initials: 'PS',
    color: '#D4AF37'
  },
  {
    quote: "I've done UEFA coaching courses. BallIQ goes deeper on tactical understanding than anything I've seen.",
    name: 'James O.',
    role: 'Licensed UEFA B coach, UK',
    initials: 'JO',
    color: '#00A19D'
  },
]

export default function Analysts() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const statsRowRef = useRef(null)
  const testimonialsRef = useRef([])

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
        trigger: statsRowRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(statsRowRef.current.querySelectorAll('.stat-block'),
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
          )
        },
        once: true
      })

      testimonialsRef.current.filter(Boolean).forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(el,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.7, delay: i * 0.12, ease: 'power3.out' }
            )
          },
          once: true
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="analysts" className="relative py-32 lg:py-40">
      {/* Ambient */}
      <div className="absolute bottom-1/3 left-0 w-96 h-96 rounded-full bg-[#00A19D] opacity-5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-20">
          <div className="anim opacity-0 section-eyebrow mb-4">The BallIQ Community</div>
          <h2 className="anim opacity-0 display-lg text-white mb-4">
            Thousands training{' '}
            <span className="text-gradient">smarter.</span>
          </h2>
          <p className="anim opacity-0 text-[#91A3B1] max-w-md mx-auto">
            From aspiring players to licensed coaches — everyone who takes football seriously.
          </p>
        </div>

        {/* Stats */}
        <div ref={statsRowRef} className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-sm overflow-hidden mb-20">
          {stats.map((stat, i) => (
            <div key={i} className="stat-block opacity-0 bg-[#1B232C] p-8 lg:p-10 text-center">
              <div className="stat-number text-gradient mb-2">
                <CountUp target={stat.n} suffix={stat.suffix} />
              </div>
              <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
              <div className="text-[#536877] text-xs">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={el => testimonialsRef.current[i] = el}
              className="opacity-0 bg-[#1B232C] border border-white/5 rounded-sm p-7 card-hover"
              data-hover
            >
              {/* Quote mark */}
              <div className="text-5xl leading-none mb-4 font-serif" style={{ color: t.color, opacity: 0.3 }}>"</div>

              <p className="text-white text-sm leading-relaxed mb-6 font-medium">
                {t.quote}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: `${t.color}25`, border: `1px solid ${t.color}40` }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-[#536877] text-xs">{t.role}</div>
                </div>

                {/* Stars */}
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} width="10" height="10" viewBox="0 0 10 10" fill="#D4AF37">
                      <path d="M5 1l1.2 2.5H9L6.9 5.2l.8 2.8L5 6.5 2.3 8l.8-2.8L1 3.5h2.8L5 1z"/>
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
