import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import CinematicIntro from './components/CinematicIntro'
import Cursor from './components/Cursor'
import NoiseOverlay from './components/NoiseOverlay'
import FootballDoodles from './components/FootballDoodles'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Intelligence from './components/Intelligence'
import Marquee from './components/Marquee'
import Modules from './components/Modules'
import Method from './components/Method'
import Analysts from './components/Analysts'
import Pricing from './components/Pricing'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  const handleEnterSite = () => {
    setIntroDone(true)
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }, 50)
  }

  // Check for ?skip param (dev convenience)
  useEffect(() => {
    if (window.location.search.includes('skip')) setIntroDone(true)
  }, [])

  // Recalculate all ScrollTrigger positions after the main site becomes visible.
  // Without this, GSAP caches stale offsets from when the content was display:none,
  // causing onEnter callbacks to never fire or fire too late.
  useEffect(() => {
    if (!introDone) return
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }, [introDone])

  return (
    <>
      <Cursor />
      <NoiseOverlay />
      <FootballDoodles />

      {/* Cinematic intro — occupies scroll space while active */}
      {!introDone && (
        <div style={{ position: 'relative', zIndex: 100 }}>
          <CinematicIntro onEnterSite={handleEnterSite} />
        </div>
      )}

      {/* Main site — hidden behind intro */}
      <div
        style={{
          opacity: introDone ? 1 : 0,
          transition: 'opacity 0.8s ease',
          display: introDone ? 'block' : 'none',
        }}
      >
        <div className="min-h-screen" style={{ background: '#0F1419' }}>
          <Nav />
          <main>
            <Hero />
            <Intelligence />
            <Marquee />
            <Modules />
            <Method />
            <Analysts />
            <Pricing />
            <FinalCTA />
          </main>
          <Footer />
        </div>
      </div>
    </>
  )
}
