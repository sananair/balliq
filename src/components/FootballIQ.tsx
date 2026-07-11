import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, ShieldAlert, TrendingUp } from 'lucide-react';

export default function FootballIQ() {
  const [hudActive, setHudActive] = useState(true);

  // Setup static locations for our player circles in this comparison
  const carrier = { x: 32, y: 58 };
  const attacker1 = { x: 68, y: 24 };
  const attacker2 = { x: 74, y: 76 };
  const defender1 = { x: 44, y: 46 };
  const defender2 = { x: 76, y: 42 };

  return (
    <div id="football-iq-experience" className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16" id="iq-header-grid">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">Section 08 // Tactical Vision</span>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
            Transform your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500 font-serif italic font-normal">vision.</span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            The untrained eye sees twenty-two players sprinting after a single leather ball. A master tactician sees a moving architecture of coordinates, angles, tension, and spaces.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="iq-grid-layout">
        
        {/* The Comparative Board Screen */}
        <div className="lg:col-span-8 bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 flex flex-col justify-between min-h-[460px] relative overflow-hidden" id="iq-board-card">
          
          {/* Pitch background outlines */}
          <div className="absolute inset-0 border border-zinc-900/20 m-4 rounded-2xl pointer-events-none" />
          
          {/* Tactical grid background only when HUD is active */}
          {hudActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"
            />
          )}

          {/* Interactive Toggle Pill inside the visual stage */}
          <div className="absolute top-6 left-6 z-10" id="hud-toggle-pill">
            <div className="bg-zinc-950/80 border border-zinc-900 p-1.5 rounded-full flex gap-1 backdrop-blur-md">
              <button
                onClick={() => setHudActive(false)}
                className={`px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest transition-all ${
                  !hudActive
                    ? 'bg-zinc-800 text-white font-semibold'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Spectator View
              </button>
              <button
                onClick={() => setHudActive(true)}
                className={`px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest transition-all flex items-center gap-1.5 ${
                  hudActive
                    ? 'bg-brand-teal text-black font-bold box-teal-glow'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Sparkles className="w-3 h-3" /> BallIQ Tactical HUD
              </button>
            </div>
          </div>

          {/* Graphical Stage */}
          <div className="relative w-full aspect-[16/9] bg-black/40 rounded-2xl border border-zinc-900 p-4 overflow-hidden mt-12" id="iq-stage">
            
            {/* SVG Overlays - HUD Vectors drawing angles, arcs, and corridors */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <AnimatePresence>
                {hudActive && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Glowing Passing Lane 1 (Carrier to Attacker 1) */}
                    <line
                      x1={`${carrier.x}%`} y1={`${carrier.y}%`}
                      x2={`${attacker1.x}%`} y2={`${attacker1.y}%`}
                      stroke="#00F5FF"
                      strokeWidth="2"
                      strokeDasharray="4,2"
                      className="drop-shadow-[0_0_8px_#00F5FF]"
                    />
                    {/* Glowing Passing Lane 2 (Carrier to Attacker 2) */}
                    <line
                      x1={`${carrier.x}%`} y1={`${carrier.y}%`}
                      x2={`${attacker2.x}%`} y2={`${attacker2.y}%`}
                      stroke="#00F5FF"
                      strokeWidth="2.5"
                      className="drop-shadow-[0_0_10px_#00F5FF]"
                    />

                    {/* Blocked line (Carrier through Defender 1 to Space) */}
                    <line
                      x1={`${carrier.x}%`} y1={`${carrier.y}%`}
                      x2={`${defender1.x}%`} y2={`${defender1.y}%`}
                      stroke="#ef4444"
                      strokeWidth="1.5"
                    />

                    {/* Pressure Ring Arc around Ball Carrier (1.2m pressure zone) */}
                    <circle
                      cx={`${carrier.x}%`} cy={`${carrier.y}%`}
                      r="12%"
                      fill="none"
                      stroke="rgba(239, 68, 68, 0.25)"
                      strokeWidth="1"
                      strokeDasharray="3,3"
                    />
                    
                    {/* Pressure wedge direction toward Defender 1 */}
                    <path
                      d={`M ${carrier.x - 2},${carrier.y - 12} A 10 10 0 0 1 ${carrier.x + 12},${carrier.y - 4}`}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2.5"
                      opacity="0.8"
                    />

                    {/* Shooting angles lines from Attacker 1 to Goal area (right flank) */}
                    <line x1={`${attacker1.x}%`} y1={`${attacker1.y}%`} x2="98%" y2="35%" stroke="rgba(0,245,255,0.2)" strokeWidth="1" />
                    <line x1={`${attacker1.x}%`} y1={`${attacker1.y}%`} x2="98%" y2="65%" stroke="rgba(0,245,255,0.2)" strokeWidth="1" />
                    <path d="M 98,35 Q 92,50 98,65" fill="none" stroke="#00F5FF" strokeWidth="1.2" opacity="0.5" />

                    {/* Floating HUD textual notations */}
                    <text x={`${carrier.x + 5}%`} y={`${carrier.y - 4}%`} fill="#ef4444" fontSize="2.2" fontFamily="monospace">
                      PRESSURED (1.2S WINDOW)
                    </text>
                    <text x={`${attacker1.x - 18}%`} y={`${attacker1.y - 4}%`} fill="#00F5FF" fontSize="2.2" fontFamily="monospace">
                      PROGRESSIVE RUN (SPEED: 32KM/H)
                    </text>
                    <text x={`${attacker2.x - 14}%`} y={`${attacker2.y + 8}%`} fill="#00F5FF" fontSize="2.2" fontFamily="monospace">
                      LANE OPEN (RETENTION: 92%)
                    </text>
                  </motion.g>
                )}
              </AnimatePresence>
            </svg>

            {/* BALL CARRIER CIRCLE */}
            <div
              style={{ left: `${carrier.x}%`, top: `${carrier.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[9px] transition-all duration-300 ${hudActive ? 'bg-black text-brand-teal border-brand-teal box-teal-glow font-bold' : 'bg-zinc-950/80 text-zinc-400 border-zinc-900'}`}>
                C1
              </div>
              <span className={`text-[8px] font-mono mt-1 whitespace-nowrap bg-black/80 px-1 rounded transition-colors ${hudActive ? 'text-brand-teal font-medium' : 'text-zinc-500'}`}>
                {hudActive ? 'Carrier [HUD]' : 'Player'}
              </span>

              {/* The Football */}
              <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-white border border-black flex items-center justify-center shadow-md">
                <div className="w-1 h-1 rounded-full bg-black" />
              </div>
            </div>

            {/* RUNNING ATTACKER 1 (Top right) */}
            <div
              style={{ left: `${attacker1.x}%`, top: `${attacker1.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[9px] transition-all duration-300 ${hudActive ? 'bg-black text-brand-teal border-brand-teal box-teal-glow font-bold' : 'bg-zinc-950/80 text-zinc-400 border-zinc-900'}`}>
                A1
              </div>
              <span className={`text-[8px] font-mono mt-1 whitespace-nowrap bg-black/80 px-1 rounded transition-colors ${hudActive ? 'text-brand-teal font-medium' : 'text-zinc-500'}`}>
                {hudActive ? 'Decoy Runner' : 'Player'}
              </span>
            </div>

            {/* RUNNING ATTACKER 2 (Bottom right) */}
            <div
              style={{ left: `${attacker2.x}%`, top: `${attacker2.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[9px] transition-all duration-300 ${hudActive ? 'bg-black text-brand-teal border-brand-teal box-teal-glow font-bold' : 'bg-zinc-950/80 text-zinc-400 border-zinc-900'}`}>
                A2
              </div>
              <span className={`text-[8px] font-mono mt-1 whitespace-nowrap bg-black/80 px-1 rounded transition-colors ${hudActive ? 'text-brand-teal font-medium' : 'text-zinc-500'}`}>
                {hudActive ? 'Pivot Target' : 'Player'}
              </span>
            </div>

            {/* DEFENDER 1 (Closing down) */}
            <div
              style={{ left: `${defender1.x}%`, top: `${defender1.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className={`w-7 h-7 rounded-full border flex items-center justify-center font-mono text-[8px] transition-all duration-300 ${hudActive ? 'bg-red-950 text-red-400 border-red-500 box-red-glow font-bold' : 'bg-zinc-950/80 text-zinc-400 border-zinc-900'}`}>
                D1
              </div>
              <span className={`text-[8px] font-mono mt-1 whitespace-nowrap bg-black/80 px-1 rounded transition-colors ${hudActive ? 'text-red-400 font-semibold' : 'text-zinc-500'}`}>
                {hudActive ? 'Pressing block' : 'Player'}
              </span>
            </div>

            {/* DEFENDER 2 (Hanging back) */}
            <div
              style={{ left: `${defender2.x}%`, top: `${defender2.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className="w-7 h-7 rounded-full bg-zinc-900/60 text-zinc-500 border border-zinc-900 flex items-center justify-center font-mono text-[8px]">
                D2
              </div>
            </div>

          </div>

          {/* HUD status report */}
          <div className="mt-4 flex justify-between items-center" id="hud-visual-legend-bar">
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              HUD overlay translates physical shapes into metrics
            </p>
            <span className="text-[11px] font-mono text-brand-teal bg-brand-teal/5 px-2 py-0.5 rounded border border-brand-teal/10">
              {hudActive ? 'BALLIQ ENGINE ACTIVE' : 'RAW PASSIVE BROADCAST'}
            </span>
          </div>

        </div>

        {/* Tactical Vision Narrative Card */}
        <div className="lg:col-span-4 flex flex-col justify-between" id="iq-editorial-card">
          <div className="bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 h-full flex flex-col justify-between space-y-8" id="iq-card-body">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-brand-teal" />
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Cognitive Shift</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-display font-extrabold text-white leading-tight">
                  You see <br />
                  <span className="text-brand-teal">22 players.</span>
                </h3>

                <h3 className="text-2xl font-display font-extrabold text-white leading-tight pt-2">
                  Professionals see <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500 font-serif italic font-normal">the solution.</span>
                </h3>

                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed pt-2 font-light">
                  To watch football intelligently is to read it like an algorithmic puzzle. Toggle the HUD button on the left to see how simple circular nodes instantly resolve into:
                </p>

                {/* Scannable bullets */}
                <div className="grid grid-cols-2 gap-3 pt-2" id="iq-metrics-bullets">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                    <span className="text-[11px] font-mono text-zinc-300">Passing Lanes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                    <span className="text-[11px] font-mono text-zinc-300">Pressure Zones</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                    <span className="text-[11px] font-mono text-zinc-300">Angle Arc</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                    <span className="text-[11px] font-mono text-zinc-300">Space Corridor</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic trend alert */}
            <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-900 flex items-center gap-3" id="iq-metric-growth">
              <TrendingUp className="w-5 h-5 text-brand-teal flex-shrink-0" />
              <div>
                <h5 className="text-[10px] font-mono text-zinc-300 uppercase">IQ Acceleration</h5>
                <p className="text-[9px] text-zinc-500 mt-0.5 leading-relaxed font-light">
                  Understanding coordinates allows beginners to anticipate plays 1.5 seconds before they occur.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
