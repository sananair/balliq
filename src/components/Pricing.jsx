import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const plans = [
  {
    name: 'Scout',
    price: 'Free',
    period: '',
    desc: 'Start developing your football intelligence at no cost.',
    features: [
      '3 foundation modules',
      'Community access',
      'Weekly tactical breakdown',
      'Basic quiz system',
    ],
    cta: 'Start Free',
    accent: '#536877',
    highlight: false,
  },
  {
    name: 'Analyst',
    price: '£19',
    period: '/ month',
    desc: 'Full access to all modules, tools, and the BallIQ community.',
    features: [
      'All 40+ training modules',
      'Scenario challenges',
      'Progress tracking',
      'Video annotation tools',
      'Expert feedback sessions',
      'Priority community access',
    ],
    cta: 'Start 7-Day Trial',
    accent: '#00A19D',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Elite',
    price: '£49',
    period: '/ month',
    desc: 'For coaches and analysts who need the deepest tactical knowledge.',
    features: [
      'Everything in Analyst',
      '1-on-1 monthly sessions',
      'Custom module creation',
      'Team account (up to 5)',
      'Advanced analytics export',
      'Certification programme',
    ],
    cta: 'Apply Now',
    accent: '#D4AF37',
    highlight: false,
  },
]

export default function Pricing() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef([])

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
        trigger: sectionRef.current,
        start: 'top 60%',
        onEnter: () => {
          gsap.fromTo(cardsRef.current.filter(Boolean),
            { opacity: 0, y: 50, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
          )
        },
        once: true
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full bg-[#00A19D] opacity-4 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="anim opacity-0 section-eyebrow mb-4">Pricing</div>
          <h2 className="anim opacity-0 display-lg text-white mb-4">
            Invest in your{' '}
            <span className="text-gradient">football mind.</span>
          </h2>
          <p className="anim opacity-0 text-[#91A3B1] max-w-md mx-auto">
            Start free, scale when you're ready. No hidden fees. Cancel anytime.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className={`opacity-0 relative rounded-sm overflow-hidden ${
                plan.highlight
                  ? 'bg-[#1B232C] border border-[#00A19D]/25 shadow-[0_0_60px_rgba(0,161,157,0.12)]'
                  : 'bg-[#1B232C] border border-white/5'
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute top-0 left-0 right-0 h-px bg-[#00A19D]" />
              )}
              {plan.badge && (
                <div className="absolute top-4 right-5">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[#00A19D] bg-[#00A19D]/10 px-2.5 py-1 rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="p-7 lg:p-8">
                {/* Plan name */}
                <div className="text-[10px] font-bold tracking-widest uppercase mb-4" style={{ color: plan.accent }}>
                  {plan.name}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl lg:text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-[#536877] text-sm font-medium">{plan.period}</span>
                </div>
                <p className="text-[#91A3B1] text-sm mb-7">{plan.desc}</p>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {plan.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-2.5">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="6" stroke={plan.accent} strokeWidth="1"/>
                        <path d="M4.5 7l2 2 3-3.5" stroke={plan.accent} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className="text-[#91A3B1] text-sm">{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#"
                  className={`block w-full py-3.5 text-center font-semibold text-sm rounded-sm transition-all duration-300 ${
                    plan.highlight
                      ? 'bg-[#00A19D] hover:bg-[#008082] text-white'
                      : 'border text-white hover:text-white'
                  }`}
                  style={!plan.highlight ? {
                    borderColor: `${plan.accent}30`,
                    color: plan.accent
                  } : {}}
                  onMouseOver={e => !plan.highlight && (e.target.style.borderColor = plan.accent)}
                  onMouseOut={e => !plan.highlight && (e.target.style.borderColor = `${plan.accent}30`)}
                  data-hover
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-[#536877] text-xs mt-8">
          All plans include 30-day money back guarantee. Prices in GBP. Tax may apply.
        </p>
      </div>
    </section>
  )
}
