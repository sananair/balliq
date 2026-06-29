import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const navLinks = ['Intelligence', 'Modules', 'Method', 'Analysts']

export default function Nav() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.3 }
    )

    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0F1419]/90 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3" data-hover>
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 bg-[#00A19D] rounded-sm rotate-45 scale-75" />
            <div className="absolute inset-0 border border-[#D4AF37] rounded-sm rotate-12 scale-90 opacity-60" />
            <span className="absolute inset-0 flex items-center justify-center text-white font-black text-xs tracking-widest z-10">IQ</span>
          </div>
          <span className="font-black text-white tracking-tight text-xl">
            Ball<span className="text-[#00A19D]">IQ</span>
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover-underline text-[#91A3B1] hover:text-white transition-colors duration-300 text-sm font-medium tracking-wide"
              data-hover
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="#" className="text-[#91A3B1] hover:text-white text-sm font-medium transition-colors duration-300" data-hover>
            Sign in
          </a>
          <a
            href="#"
            className="relative group px-5 py-2.5 bg-[#00A19D] hover:bg-[#008082] text-white font-semibold text-sm rounded-sm transition-all duration-300 overflow-hidden"
            data-hover
          >
            <span className="relative z-10">Start Training</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-500 overflow-hidden ${menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-[#1B232C] border-t border-white/5 px-6 py-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[#91A3B1] hover:text-white text-base font-medium py-2 border-b border-white/5"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a href="#" className="mt-2 px-5 py-3 bg-[#00A19D] text-white font-semibold text-sm text-center rounded-sm">
            Start Training
          </a>
        </div>
      </div>
    </nav>
  )
}
