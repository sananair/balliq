import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null)
  const barRef = useRef(null)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const tl = gsap.timeline()

    // Fill progress bar
    tl.to({ val: 0 }, {
      val: 100,
      duration: 1.6,
      ease: 'power2.inOut',
      onUpdate: function() {
        setPct(Math.round(this.targets()[0].val))
      }
    })

    // Slide out loader
    tl.to(loaderRef.current, {
      yPercent: -100,
      duration: 0.9,
      ease: 'power4.inOut',
      delay: 0.2,
      onComplete: () => {
        if (onComplete) onComplete()
      }
    })
  }, [onComplete])

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[99999] bg-[#0F1419] flex flex-col items-center justify-center"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-16">
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 bg-[#00A19D] rounded-sm rotate-45 scale-75" />
          <div className="absolute inset-0 border border-[#D4AF37] rounded-sm rotate-12 scale-90 opacity-60" />
          <span className="absolute inset-0 flex items-center justify-center text-white font-black text-sm z-10">IQ</span>
        </div>
        <span className="font-black text-white tracking-tight text-3xl">
          Ball<span className="text-[#00A19D]">IQ</span>
        </span>
      </div>

      {/* Progress */}
      <div className="w-64">
        <div className="h-px bg-white/5 rounded-full overflow-hidden mb-3">
          <div
            ref={barRef}
            className="h-full bg-gradient-to-r from-[#00A19D] to-[#D4AF37] rounded-full transition-none"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-[#536877] tracking-widest uppercase font-mono">Loading intelligence</span>
          <span className="text-[10px] text-[#00A19D] font-mono">{pct}%</span>
        </div>
      </div>

      {/* Decorative pitch lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <line x1="50" y1="0" x2="50" y2="100" stroke="#00A19D" strokeWidth="0.1"/>
          <circle cx="50" cy="50" r="15" stroke="#00A19D" strokeWidth="0.1" fill="none"/>
          <rect x="5" y="5" width="90" height="90" stroke="#00A19D" strokeWidth="0.1" fill="none"/>
        </svg>
      </div>
    </div>
  )
}
