import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import football from "../assets/football-3d.png";
import TacticalBoard from './TacticalBoard'
import stadiumBg from "../assets/stadium-hero.jpg";

gsap.registerPlugin(ScrollTrigger)

// Stadium light ray
function LightRay({ x, angle, opacity }) {
  return (
    <div
      className="absolute top-0 pointer-events-none"
      style={{
        left: `${x}%`,
        width: '2px',
        height: '100%',
        background: 'linear-gradient(160deg, #0a1018 0%, #0F1419 40%, #111c24 100%)',
        transform: `rotate(${angle}deg)`,
        transformOrigin: 'top center',
      }}
    />
  )
}

// Animated passing dot along a path
function PassingDot({ pathId, duration, delay, color }) {
  const dotRef = useRef(null)
  useEffect(() => {
    if (!dotRef.current) return
    gsap.to(dotRef.current, {
      motionPath: { path: `#${pathId}`, align: `#${pathId}`, autoRotate: false },
      duration,
      delay,
      ease: 'none',
      repeat: -1,
      repeatDelay: duration * 0.5,
    })
  }, [pathId, duration, delay])
  return (
    <circle ref={dotRef} r="3" fill={color} opacity="0.8"/>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const headlineRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const eyebrowRef = useRef(null)
  const statsRef = useRef(null)
  const footballRef = useRef(null)
  const rightPanelRef = useRef(null)
  const stadiumRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      // Eyebrow
      tl.fromTo(eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      )

      // Headline word by word
      const words = headlineRef.current?.querySelectorAll('.word')
      if (words?.length) {
        tl.fromTo(words,
          { opacity: 0, y: 70, skewY: 5 },
          { opacity: 1, y: 0, skewY: 0, duration: 0.95, stagger: 0.07, ease: "expo.out" },
          '-=0.4'
        )
      }

      // Sub
      tl.fromTo(subRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
        '-=0.4'
      )

      // CTA
      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.35'
      )

      // Stadium lights in
      tl.fromTo(stadiumRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2, ease: 'power1.inOut' },
        0
      )

      // Right panel slide in
      tl.fromTo(rightPanelRef.current,
        { opacity: 0, x: 40, scale: 0.97 },
        { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: 'power3.out' },
        '-=0.9'
      )

      // Football entrance: drop + settle + float
      tl.fromTo(footballRef.current,
        { opacity: 0, y: -60, rotation: -45, scale: 0.6 },
        { opacity: 1, y: 0, rotation: 8, scale: 1, duration: 1.0, ease: 'back.out(1.2)' },
        '-=1.0'
      )

      // Continuous float + slow rotation
      gsap.to(footballRef.current, {
        y: -14,
        duration: 3.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.5,
      })
      gsap.to(footballRef.current, {
        rotation: 18,
        duration: 8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.5,
      })

      // Stats
      tl.fromTo(statsRef.current?.querySelectorAll('.stat-item') || [],
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        '-=0.3'
      )

      // Scroll parallax
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
        onUpdate: (self) => {
          if (rightPanelRef.current) {
            gsap.set(rightPanelRef.current, { y: self.progress * 80, opacity: 1 - self.progress * 1.2 })
          }
          if (footballRef.current) {
            gsap.set(footballRef.current,{
    y:self.progress*-120,
    scale:1+self.progress*1.8,
    rotation:self.progress*25
})
          }
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
  const move = (e) => {
    const x = (e.clientX - window.innerWidth / 2) / 30;
    const y = (e.clientY - window.innerHeight / 2) / 30;

    gsap.to(footballRef.current,{
    x,
    y,
    duration:.8
})

gsap.to(headlineRef.current,{
    x:x*.15,
    y:y*.15,
    duration:1
})

gsap.to(subRef.current,{
    x:x*.1,
    y:y*.1,
    duration:1
})

gsap.to(rightPanelRef.current,{
    x:x*.08,
    y:y*.08,
    duration:1
});
  };

  window.addEventListener("mousemove", move);
  return () => window.removeEventListener("mousemove", move);
}, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      id="hero"
      style={{ background: 'linear-gradient(160deg, #0a1018 0%, #0F1419 40%, #111c24 100%)' }}
    >
      <img
  ref={stadiumRef}
  src={stadiumBg}
  alt=""
  className="absolute inset-0 w-full h-full object-cover"
  style={{
    opacity: 0.22,
    filter: "brightness(.28) blur(4px)",
    transform: "scale(1.08)",
    zIndex: -3,
  }}
/>

<div
  className="absolute inset-0"
  style={{
    background:
      "linear-gradient(to bottom, rgba(10,16,24,.82), rgba(15,20,25,.55), rgba(10,16,24,.88))",
    zIndex: -2,
  }}
/>
      {/* ── STADIUM ATMOSPHERE ── */}
      <div ref={stadiumRef} className="absolute inset-0 pointer-events-none opacity-0">
        {/* Distant stadium floodlight beams */}
        <LightRay x={18} angle={8}  opacity={0.025} />
        <LightRay x={22} angle={5}  opacity={0.018} />
        <LightRay x={78} angle={-8} opacity={0.025} />
        <LightRay x={82} angle={-5} opacity={0.018} />

        {/* Top-corner floodlight halos */}
        <div className="absolute top-0 left-[15%] w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)' }} />
        <div className="absolute top-0 right-[15%] w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)' }} />

        {/* Ground-level pitch glow (green turf reflection) */}
        <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 100%, rgba(0,40,20,0.35) 0%, transparent 100%)' }} />

        {/* Main ambient teal */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(0,161,157,0.07) 0%, transparent 70%)' }} />
      </div>

      {/* Subtle pitch grid - more visible than before */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,161,157,0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,161,157,0.055) 1px, transparent 1px)
          `,
          backgroundSize: '52px 52px',
        }}
      />

      {/* Top/bottom fades */}
      <div className="absolute inset-x-0 top-0 h-28 pointer-events-none z-10"
        style={{ background: 'linear-gradient(to bottom, #0a1018 0%, transparent 100%)' }}/>
      <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none z-10"
        style={{ background: 'linear-gradient(to top, #0F1419 0%, transparent 100%)' }}/>

      {/* ── CONTENT ── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">

          {/* LEFT: Text */}
          <div className="flex flex-col justify-center">
            {/* Eyebrow */}
            <div ref={eyebrowRef} className="opacity-0 flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-[#00A19D]" />
              <span className="section-eyebrow">Football Intelligence Platform</span>
            </div>

            {/* Headline */}
            <h1 ref={headlineRef} className="display-xl text-white mb-7 overflow-hidden">
              {['Think', 'Like', 'An', 'Elite'].map((word, i) => (
                <span key={i} className="inline-block mr-[0.22em] overflow-hidden">
                  <span className="word inline-block">{word}</span>
                </span>
              ))}
              <br />
              <span className="inline-block overflow-hidden">
                <span className="word inline-block text-gradient">Footballer.</span>
              </span>
            </h1>

            {/* Sub */}
            <p ref={subRef} className="opacity-0 text-[#91A3B1] text-lg max-w-md leading-relaxed mb-9">
              BallIQ trains the mind behind the movement — tactical intelligence,
              spatial awareness, and decision-making at elite speed.
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="opacity-0 flex flex-wrap items-center gap-4 mb-14">
              <a
                href="#"
                className="group relative px-7 py-3.5 bg-[#00A19D] hover:bg-[#008082] text-white font-semibold text-sm rounded-sm transition-all duration-300 overflow-hidden"
                data-hover
              >
                <span className="relative z-10 flex items-center gap-2">
                  Begin Training
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"/>
              </a>
              <a
                href="#modules"
                className="px-7 py-3.5 border border-white/15 hover:border-[#00A19D]/50 text-[#91A3B1] hover:text-white font-medium text-sm rounded-sm transition-all duration-300"
                data-hover
              >
                Explore Modules
              </a>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="flex items-center gap-10">
              {[
                { n: '6', label: 'Intelligence Pillars' },
                { n: '40+', label: 'Training Modules' },
                { n: '2,400+', label: 'Analysts Enrolled' },
              ].map(({ n, label }, i) => (
                <div key={i} className="stat-item opacity-0">
                  <div className="text-2xl font-black text-white mb-0.5">{n}</div>
                  <div className="text-[10px] text-[#536877] font-medium tracking-widest uppercase">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Football + Tactical board */}
          <div ref={rightPanelRef} className="relative flex flex-col items-center justify-center opacity-0 lg:pl-8">

            {/* Football - dominant hero object */}
            <div
              ref={footballRef}
              className="opacity-0 relative z-20 mb-6"
              style={{ filter: `drop-shadow(0 35px 90px rgba(0,0,0,.75))
 drop-shadow(0 0 70px rgba(0,161,157,.35))` }}
            >
              <img
  src={football}
  alt="Football"
  className="w-[380px] lg:w-[430px] object-contain hero-ball"
/>
            </div>

            {/* Tactical board panel */}
            <div className="relative w-full max-w-md">
              {/* Panel header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00A19D] pulse-ring" style={{ animation: 'pulse-ring 2s ease-out infinite' }}/>
                  <span className="text-[10px] font-mono text-[#00A19D] tracking-widest uppercase">Live Tactical Feed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60" />
                  <span className="text-[10px] font-mono text-[#536877]">4 – 3 – 3 / HIGH PRESS</span>
                </div>
              </div>

              {/* Board */}
              <div
                className="border border-white/8 rounded-sm overflow-hidden"
                style={{ background: 'rgba(15,20,25,0.85)', backdropFilter: 'blur(12px)' }}
              >
                <TacticalBoard className="w-full" />
              </div>

              {/* Board footer */}
              <div className="flex items-center justify-between mt-3 px-1">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full border border-[#00A19D]/55" />
                    <span className="text-[9px] text-[#536877] font-mono">Your team</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full border border-[#D4AF37]/55" />
                    <span className="text-[9px] text-[#536877] font-mono">Opposition</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-6 h-px bg-white/40" />
                  <span className="text-[9px] text-[#536877] font-mono">Pass</span>
                  <div className="w-6 h-px border-t border-[#00A19D]/50" style={{ borderStyle: 'dashed' }} />
                  <span className="text-[9px] text-[#536877] font-mono">Run</span>
                </div>
              </div>
            </div>

            {/* Decorative corner accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 pointer-events-none opacity-30">
              <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 0 96 Q 0 0 96 0" stroke="rgba(0,161,157,0.3)" strokeWidth="0.8" fill="none"/>
                <circle cx="96" cy="0" r="4" fill="rgba(0,161,157,0.3)"/>
                <circle cx="0" cy="96" r="4" fill="rgba(0,161,157,0.3)"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#536877]">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#536877]" />
          <span className="text-[9px] tracking-[0.2em] uppercase font-mono">Scroll</span>
        </div>
      </div>
    </section>
  )
}
