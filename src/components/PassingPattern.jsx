import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// Animated passing pattern - triangles and combinations
// Used as background decoration in sections
export default function PassingPattern({ className = '' }) {
  const svgRef = useRef(null)

  const nodes = [
    { id: 'A', x: 80,  y: 200 },
    { id: 'B', x: 280, y: 80  },
    { id: 'C', x: 480, y: 180 },
    { id: 'D', x: 360, y: 320 },
    { id: 'E', x: 160, y: 360 },
    { id: 'F', x: 550, y: 340 },
    { id: 'G', x: 680, y: 160 },
  ]

  const passes = [
    ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'E'],
    ['E', 'A'], ['B', 'D'], ['C', 'F'], ['F', 'G'],
    ['G', 'C'], ['D', 'F'],
  ]

  const getNode = (id) => nodes.find(n => n.id === id)

  useEffect(() => {
    if (!svgRef.current) return
    const lines = svgRef.current.querySelectorAll('.pass-seg')
    const dots = svgRef.current.querySelectorAll('.node-dot')

    // Draw lines sequentially
    gsap.fromTo(lines,
      { strokeDashoffset: 300 },
      {
        strokeDashoffset: 0,
        duration: 1.2,
        stagger: 0.18,
        ease: 'power2.inOut',
        delay: 0.3,
      }
    )

    // Pulse nodes
    dots.forEach((dot, i) => {
      gsap.to(dot, {
        r: 4.5,
        opacity: 0.9,
        duration: 1.5,
        delay: i * 0.25,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    })

    // Travelling ball along passes
    const ball = svgRef.current.querySelector('.travel-ball')
    if (ball) {
      const pathCoords = passes.flatMap(([a, b]) => {
        const na = getNode(a), nb = getNode(b)
        return [na, nb]
      })

      let idx = 0
      const travel = () => {
        const from = pathCoords[idx % pathCoords.length]
        const to = pathCoords[(idx + 1) % pathCoords.length]
        idx++
        gsap.to(ball, {
          attr: { cx: to.x, cy: to.y },
          duration: 0.7,
          ease: 'power2.inOut',
          onComplete: travel,
        })
      }
      gsap.set(ball, { attr: { cx: pathCoords[0].x, cy: pathCoords[0].y } })
      setTimeout(travel, 1000)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 780 440"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="passGlow">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>

      {/* Pass lines */}
      {passes.map(([a, b], i) => {
        const na = getNode(a), nb = getNode(b)
        if (!na || !nb) return null
        const len = Math.sqrt((nb.x-na.x)**2 + (nb.y-na.y)**2)
        return (
          <line
            key={i}
            className="pass-seg"
            x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
            stroke="rgba(0,161,157,0.15)"
            strokeWidth="1"
            strokeDasharray={`${len} ${len}`}
            strokeDashoffset={len}
          />
        )
      })}

      {/* Node dots */}
      {nodes.map(n => (
        <circle
          key={n.id}
          className="node-dot"
          cx={n.x} cy={n.y} r="3.5"
          fill="rgba(0,161,157,0.3)"
          stroke="rgba(0,161,157,0.5)"
          strokeWidth="1"
        />
      ))}

      {/* Travelling ball */}
      <circle
        className="travel-ball"
        cx="80" cy="200" r="5"
        fill="#00A19D"
        opacity="0.7"
        filter="url(#passGlow)"
      />
    </svg>
  )
}
