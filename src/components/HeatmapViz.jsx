// Heatmap visualization for Spatial Awareness card
export default function HeatmapViz({ className = '' }) {
  // Hardcoded heatmap intensity grid - represents zones where a player
  // receives the ball most (classic 8 / advanced midfielder profile)
  const zones = [
    // row, col, intensity 0-1
    [0,2,0.05],[0,3,0.08],[0,4,0.05],
    [1,1,0.10],[1,2,0.22],[1,3,0.30],[1,4,0.18],[1,5,0.08],
    [2,0,0.06],[2,1,0.28],[2,2,0.60],[2,3,0.80],[2,4,0.45],[2,5,0.20],[2,6,0.07],
    [3,0,0.08],[3,1,0.35],[3,2,0.75],[3,3,1.00],[3,4,0.70],[3,5,0.35],[3,6,0.10],
    [4,0,0.06],[4,1,0.28],[4,2,0.60],[4,3,0.78],[4,4,0.50],[4,5,0.22],[4,6,0.07],
    [5,1,0.12],[5,2,0.25],[5,3,0.35],[5,4,0.20],[5,5,0.10],
    [6,2,0.06],[6,3,0.10],[6,4,0.06],
  ]

  const COLS = 7, ROWS = 7
  const CW = 40, CH = 28

  const getColor = (intensity) => {
    if (intensity < 0.25) return `rgba(0,161,157,${intensity * 0.6})`
    if (intensity < 0.55) return `rgba(0,180,140,${intensity * 0.7})`
    if (intensity < 0.80) return `rgba(212,175,55,${intensity * 0.75})`
    return `rgba(255,200,60,${intensity * 0.85})`
  }

  const zoneMap = {}
  zones.forEach(([r,c,v]) => { zoneMap[`${r}-${c}`] = v })

  return (
    <svg
      viewBox={`0 0 ${COLS * CW} ${ROWS * CH}`}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Cells */}
      {Array.from({ length: ROWS }, (_, r) =>
        Array.from({ length: COLS }, (_, c) => {
          const intensity = zoneMap[`${r}-${c}`] || 0
          return (
            <rect
              key={`${r}-${c}`}
              x={c * CW} y={r * CH}
              width={CW} height={CH}
              fill={intensity > 0.01 ? getColor(intensity) : 'transparent'}
              rx="1"
            />
          )
        })
      )}

      {/* Pitch outline overlay */}
      <rect x="1" y="1" width={COLS*CW - 2} height={ROWS*CH - 2}
        fill="none" stroke="rgba(0,161,157,0.15)" strokeWidth="0.8"/>

      {/* Hotspot label */}
      <text x={3*CW + CW/2} y={3*CH + CH/2 + 1}
        textAnchor="middle" dominantBaseline="middle"
        fill="rgba(255,255,255,0.5)" fontSize="7"
        fontFamily="monospace" fontWeight="600">
        HOT
      </text>

      {/* Legend bar */}
      <defs>
        <linearGradient id="heatLegend" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(0,161,157,0.3)"/>
          <stop offset="50%" stopColor="rgba(212,175,55,0.6)"/>
          <stop offset="100%" stopColor="rgba(255,200,60,0.85)"/>
        </linearGradient>
      </defs>
      <rect x={COLS*CW*0.1} y={ROWS*CH - 5} width={COLS*CW*0.8} height="3"
        fill="url(#heatLegend)" rx="1.5"/>
      <text x={COLS*CW*0.1} y={ROWS*CH - 8}
        fill="rgba(255,255,255,0.2)" fontSize="5" fontFamily="monospace">LOW</text>
      <text x={COLS*CW*0.9} y={ROWS*CH - 8}
        textAnchor="end" fill="rgba(255,255,255,0.2)" fontSize="5" fontFamily="monospace">HIGH</text>
    </svg>
  )
}
