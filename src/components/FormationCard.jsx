// Compact formation diagram used as decorative/educational element
function Dot({ x, y, filled = true, color = '#00A19D', size = 5 }) {
  return filled
    ? <circle cx={x} cy={y} r={size} fill={color} opacity="0.8"/>
    : <circle cx={x} cy={y} r={size} stroke={color} strokeWidth="1.2" fill="none" opacity="0.7"/>
}

const FORMATIONS = {
  '4-3-3': {
    home: [
      { x: 20, y: 100 },                                   // GK
      { x: 52, y: 30 }, { x: 52, y: 70 }, { x: 52, y: 130 }, { x: 52, y: 170 }, // DEF
      { x: 100, y: 55 }, { x: 100, y: 100 }, { x: 100, y: 145 },                // MID
      { x: 148, y: 30 }, { x: 148, y: 100 }, { x: 148, y: 170 },                // FWD
    ]
  },
  '4-4-2': {
    home: [
      { x: 20, y: 100 },
      { x: 52, y: 30 }, { x: 52, y: 70 }, { x: 52, y: 130 }, { x: 52, y: 170 },
      { x: 100, y: 30 }, { x: 100, y: 75 }, { x: 100, y: 125 }, { x: 100, y: 170 },
      { x: 148, y: 70 }, { x: 148, y: 130 },
    ]
  },
  '3-5-2': {
    home: [
      { x: 20, y: 100 },
      { x: 52, y: 55 }, { x: 52, y: 100 }, { x: 52, y: 145 },
      { x: 95, y: 20 }, { x: 95, y: 60 }, { x: 95, y: 100 }, { x: 95, y: 140 }, { x: 95, y: 180 },
      { x: 148, y: 70 }, { x: 148, y: 130 },
    ]
  },
}

export default function FormationCard({ formation = '4-3-3', active = false, onClick }) {
  const config = FORMATIONS[formation]
  if (!config) return null
  const color = active ? '#00A19D' : '#536877'

  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center gap-2 p-4 rounded-sm border transition-all duration-300 ${
        active
          ? 'border-[#00A19D]/35 bg-[#00A19D]/5'
          : 'border-white/5 bg-[#1B232C] hover:border-white/15'
      }`}
      data-hover
    >
      <svg viewBox="0 0 170 200" className="w-24 h-28" fill="none">
        {/* Pitch lines */}
        <rect x="8" y="8" width="154" height="184" stroke={color} strokeWidth="0.8" opacity="0.2" rx="1"/>
        <line x1="8" y1="100" x2="162" y2="100" stroke={color} strokeWidth="0.5" opacity="0.15"/>
        <circle cx="85" cy="100" r="20" stroke={color} strokeWidth="0.5" opacity="0.12" fill="none"/>
        {/* Players */}
        {config.home.map((p, i) => (
          <Dot key={i} x={p.x} y={p.y} color={color} size={active ? 5.5 : 4.5} />
        ))}
      </svg>
      <span className={`text-xs font-bold font-mono tracking-wider transition-colors duration-300 ${
        active ? 'text-[#00A19D]' : 'text-[#536877]'
      }`}>
        {formation}
      </span>
    </button>
  )
}
