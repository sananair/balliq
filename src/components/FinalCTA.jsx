import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PitchField from './PitchField'
import Football from "../assets/football-3d.png";

gsap.registerPlugin(ScrollTrigger)

export default function FinalCTA() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const pitchRef = useRef(null)
  const ballRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: contentRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(contentRef.current.querySelectorAll('.anim'),
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }
          )
        },
        once: true
      })

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(pitchRef.current,
            { opacity: 0, scale: 0.94 },
            { opacity: 1, scale: 1, duration: 2, ease: 'power2.out' }
          )
          gsap.fromTo(ballRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.2, ease: 'back.out(1.5)', delay: 0.4 }
          )
          // Float ball
          gsap.to(ballRef.current, {
            y: -12, duration: 3, ease: 'sine.inOut',
            yoyo: true, repeat: -1, delay: 1.5
          })
          gsap.to(ballRef.current, {
            rotation: 20, duration: 9, ease: 'sine.inOut',
            yoyo: true, repeat: -1, delay: 1.5
          })
        },
        once: true
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      {/* Prominent pitch - full width background */}
      <div ref={pitchRef} className="absolute inset-0 flex items-center justify-center opacity-0 pointer-events-none">
        <PitchField className="w-full max-w-7xl" opacity={0.5} />
      </div>

      {/* Stadium atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floodlight from corners */}
        {[
          { l: '5%',  t: 0, angle: '12deg' },
          { l: '10%', t: 0, angle: '8deg' },
          { r: '5%',  t: 0, angle: '-12deg' },
          { r: '10%', t: 0, angle: '-8deg' },
        ].map((ray, i) => (
          <div key={i} className="absolute top-0 w-px"
            style={{
              left: ray.l, right: ray.r,
              height: '60%',
              background: `linear-gradient(to bottom, rgba(212,175,55,${i % 2 === 0 ? '0.04' : '0.025'}) 0%, transparent 100%)`,
              transform: `rotate(${ray.angle})`,
              transformOrigin: 'top center',
            }}
          />
        ))}
        {/* Ground reflection */}
        <div className="absolute bottom-0 left-0 right-0 h-48"
          style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0,40,20,0.3) 0%, transparent 100%)' }}
        />
        {/* Ambient primary glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[700px] h-[400px] rounded-full"
            style={{ background: 'radial-gradient(ellipse, rgba(0,161,157,0.06) 0%, transparent 70%)' }}
          />
        </div>
      </div>

      <div className="absolute inset-x-0 top-0 h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #0F1419 0%, transparent 100%)' }}/>
      <div className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0F1419 0%, transparent 100%)' }}/>

      <div ref={contentRef} className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          {/* Left: text */}
          <div>
            <div className="anim opacity-0 section-eyebrow mb-6">Your next level starts now</div>

            <h2 className="anim opacity-0 display-xl text-white mb-6">
              The game is played<br />
              in the <span className="text-gradient">mind first.</span>
            </h2>

            <p className="anim opacity-0 text-[#91A3B1] text-lg max-w-lg mb-10 leading-relaxed">
              Join 2,400+ players, coaches, and analysts training the intelligence
              that separates good from elite.
            </p>

            <div className="anim opacity-0 flex flex-wrap items-center gap-4 mb-8">
              <a
                href="#"
                className="group relative px-8 py-4 bg-[#00A19D] hover:bg-[#008082] text-white font-bold text-base rounded-sm transition-all duration-300 overflow-hidden"
                data-hover
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  Begin Your Training
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"/>
              </a>
              <a
                href="#"
                className="px-8 py-4 border border-white/10 hover:border-white/30 text-[#91A3B1] hover:text-white font-medium text-base rounded-sm transition-all duration-300"
                data-hover
              >
                Watch Free Sample
              </a>
            </div>

            <div className="anim opacity-0 flex flex-wrap items-center gap-5">
              {['No credit card required', 'Cancel anytime', '30-day guarantee'].map((item, i) => (
                <span key={i} className="flex items-center gap-1.5 text-[#536877] text-xs">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <circle cx="5" cy="5" r="4" stroke="#00A19D" strokeWidth="1"/>
                    <path d="M3 5l1.5 1.5L7 3.5" stroke="#00A19D" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: floating football */}
          <div
            ref={ballRef}
            className="opacity-0 hidden lg:flex items-center justify-center"
            style={{ filter: 'drop-shadow(0 30px 80px rgba(0,0,0,0.8)) drop-shadow(0 0 40px rgba(0,161,157,0.15))' }}
          >
            <img
  src={Football}
  alt="Football"
  style={{
    width: "250px",
    height: "250px",
    border: "2px solid red",
    background: "white",
    objectFit: "contain",
  }}
/>
          </div>
        </div>
      </div>
    </section>
  )
}
