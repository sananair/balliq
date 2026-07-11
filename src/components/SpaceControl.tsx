import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MoveHorizontal, Eye, Shield } from 'lucide-react';

export default function SpaceControl() {
  // spacing percentage (0 to 100)
  const [spacing, setSpacing] = useState(20);

  // Calculate player coordinates based on spacing slider
  // Ball carrier (Static)
  const ballCarrier = { x: 30, y: 50 };
  
  // Running attacker (runs away as spacing increases)
  // At spacing = 0, he's at x=42, y=48 (very close to ball, crowded)
  // At spacing = 100, he's at x=78, y=25 (wide, stretching the defense)
  const attackerX = 42 + (spacing / 100) * 36;
  const attackerY = 48 - (spacing / 100) * 23;

  // Defender following attacker (always stays close to him)
  const defenderX = attackerX + 5 - (spacing / 100) * 3;
  const defenderY = attackerY + 6 - (spacing / 100) * 4;

  // Second teammate running into the created pocket of space
  // At spacing = 0, there is no space so he stays deep (x=25, y=20)
  // At spacing = 100, he charges forward into the massive pocket (x=55, y=65)
  const supportX = 25 + (spacing / 100) * 30;
  const supportY = 22 + (spacing / 100) * 43;

  // Calculate the vertices of the 'Opened Space' pocket polygon (glowing green/teal wedge)
  // The pocket is between ballCarrier, the running attacker dragging defender away, and the center pitch
  const spacePolygonPoints = `
    ${ballCarrier.x + 8},${ballCarrier.y + 10} 
    ${attackerX - 8},${attackerY + 12} 
    ${supportX},${supportY - 8}
  `;

  return (
    <div id="space-control-experience" className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Editorial Headline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16" id="space-header-grid">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">Section 05 // The Ghost Dimension</span>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
            Space wins games. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500 font-serif italic font-normal">The invisible variable.</span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            In football, the smartest player does not chase the ball. They run away from it, dragging defenders like magnets to build glowing corridors of opportunity for their teammates.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="space-control-grid">
        
        {/* Interactive Interactive Coordinate Board */}
        <div className="lg:col-span-8 bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 flex flex-col justify-between relative min-h-[460px] overflow-hidden" id="space-canvas-wrapper">
          
          {/* Pitch Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-70 pointer-events-none" />

          {/* Canvas stage */}
          <div className="relative w-full aspect-[16/9] bg-black/40 rounded-2xl border border-zinc-900 overflow-hidden" id="space-visual-canvas">
            
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              
              {/* Dynamic SPACE POLYGON - expands and glows as spacing increases */}
              {spacing > 35 && (
                <g className="transition-opacity duration-300">
                  <polygon
                    points={spacePolygonPoints}
                    fill="rgba(0, 245, 255, 0.05)"
                    stroke="#00F5FF"
                    strokeWidth="1"
                    strokeDasharray="4,2"
                    className="drop-shadow-[0_0_15px_rgba(0,245,255,0.4)]"
                  />
                  {/* Floating space text overlay */}
                  <text
                    x={`${(ballCarrier.x + attackerX + supportX) / 3 - 4}%`}
                    y={`${(ballCarrier.y + attackerY + supportY) / 3}%`}
                    fill="#00F5FF"
                    fontSize="2.5"
                    fontFamily="monospace"
                    letterSpacing="0.1"
                    fontWeight="bold"
                    className="animate-pulse"
                  >
                    CREATING SPACE ({Math.round(spacing)}%)
                  </text>
                </g>
              )}

              {/* Dotted lines showing drag magnetic pull */}
              <line
                x1={`${attackerX}%`} y1={`${attackerY}%`}
                x2={`${defenderX}%`} y2={`${defenderY}%`}
                stroke="#ef4444" strokeWidth="0.8" strokeDasharray="2,2"
                opacity="0.6"
              />

              {/* Tactician grids */}
              {spacing > 50 && (
                <g opacity="0.4">
                  <circle cx={`${supportX}%`} cy={`${supportY}%`} r="6" fill="none" stroke="#00F5FF" strokeWidth="0.3" strokeDasharray="2,1" />
                  <line x1={`${supportX}%`} y1={`${supportY}%`} x2={`${(ballCarrier.x + attackerX + supportX) / 3}%`} y2={`${(ballCarrier.y + attackerY + supportY) / 3}%`} stroke="#00F5FF" strokeWidth="0.3" />
                </g>
              )}
            </svg>

            {/* STATIC PLAYER WITH THE BALL */}
            <div
              style={{ left: `${ballCarrier.x}%`, top: `${ballCarrier.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
            >
              <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center font-mono text-[9px] text-zinc-400">
                P1
              </div>
              <span className="text-[8px] font-mono mt-1 text-zinc-500 whitespace-nowrap bg-zinc-950/80 px-1 rounded border border-zinc-900/60">
                Ball Carrier
              </span>

              {/* The Ball resting at carrier foot */}
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-white border border-black flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-black" />
              </div>
            </div>

            {/* ATTACKER RUNNING AWAY TO THE FLANK */}
            <motion.div
              style={{ left: `${attackerX}%`, top: `${attackerY}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
            >
              <div className="w-8 h-8 rounded-full bg-white text-black border border-white flex items-center justify-center font-mono text-[10px] font-bold shadow-lg">
                P2
              </div>
              <span className="text-[8px] font-mono mt-1 text-zinc-400 whitespace-nowrap bg-zinc-950/80 px-1 rounded border border-zinc-900/60">
                Decoy Winger
              </span>
            </motion.div>

            {/* DEFENDER BEING MAGNETIZED & DRAGGED AWAY */}
            <motion.div
              style={{ left: `${defenderX}%`, top: `${defenderY}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
            >
              <div className="w-7 h-7 rounded-full bg-red-950 text-red-400 border border-red-500/50 flex items-center justify-center font-mono text-[9px]">
                D1
              </div>
              <span className="text-[8px] font-mono mt-1 text-red-500 whitespace-nowrap bg-zinc-950/80 px-1 rounded border border-zinc-900/60">
                Full-back (Dragged)
              </span>
            </motion.div>

            {/* SECOND TEAMMATE EXPLOITING THE CREATED EMPTY HOLE */}
            <motion.div
              style={{ left: `${supportX}%`, top: `${supportY}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
            >
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[10px] font-bold transition-all duration-300 ${spacing > 50 ? 'bg-brand-teal text-black border-white box-teal-glow' : 'bg-zinc-900 text-zinc-400 border-zinc-800'}`}>
                P3
              </div>
              <span className={`text-[8px] font-mono mt-1 whitespace-nowrap bg-zinc-950/80 px-1 rounded border border-zinc-900/60 transition-colors duration-300 ${spacing > 50 ? 'text-brand-teal' : 'text-zinc-500'}`}>
                {spacing > 50 ? 'Running to Space' : 'Waiting...'}
              </span>
            </motion.div>

          </div>

          {/* Dilation interactive slider */}
          <div className="mt-8 bg-zinc-950/40 border border-zinc-900 p-6 rounded-2xl space-y-4" id="dilation-slider-panel">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <MoveHorizontal className="w-4 h-4 text-brand-teal" />
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">
                  Dilation Slider: Drag to manipulate space
                </span>
              </div>
              <span className="text-xs font-mono text-brand-teal font-semibold">
                {spacing === 0 ? 'Congested Block' : spacing === 100 ? 'Stretched System' : 'Dilating...'}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Cluttered (0%)</span>
              <input
                type="range"
                min="0"
                max="100"
                value={spacing}
                onChange={(e) => setSpacing(Number(e.target.value))}
                className="flex-1 accent-brand-teal bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                id="space-dilation-slider"
              />
              <span className="text-[10px] font-mono text-brand-teal uppercase font-semibold">Decoy (100%)</span>
            </div>
          </div>

        </div>

        {/* Informative Side Editorial Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between" id="space-explanation-panel">
          <div className="bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 h-full flex flex-col justify-between space-y-8" id="space-doctrine">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-brand-teal" />
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Tactical Doctrine</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl font-display font-bold text-white leading-tight">
                  The smartest player doesn't chase the ball. <br />
                  <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">They control the space.</span>
                </h3>
                
                {spacing < 35 ? (
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
                    <strong>Currently: Congested (0-30%)</strong>. Attacker P2 is standing right next to the ball, dragging defender D1 right with him. The passing lanes are completely squeezed. P3 has no space to move forward. The play is dead.
                  </p>
                ) : spacing < 75 ? (
                  <p className="text-zinc-300 text-xs md:text-sm leading-relaxed font-light">
                    <strong>Currently: Dilating (31-74%)</strong>. Attacker P2 begins sprinting away to the corner flag. Defender D1 is forced to follow him to prevent a long lob. Look at the pocket of space opening up in the center-right.
                  </p>
                ) : (
                  <p className="text-brand-teal text-xs md:text-sm leading-relaxed font-light">
                    <strong>Currently: Stretched (75-100%)</strong>. Beautiful! Attacker P2 has fully dragged defender D1 out of position. A massive glowing vacuum has opened. Teammate P3 instantly exploits this "Pocket of Space" to receive a clean progressive pass and break the lines.
                  </p>
                )}
              </div>
            </div>

            {/* Defensive alert warning */}
            <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-900 flex items-start gap-3" id="space-defensive-disaster">
              <Shield className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
              <div>
                <h5 className="text-[11px] font-mono text-zinc-300 uppercase">Defensive System Fail</h5>
                <p className="text-[10px] text-zinc-500 mt-0.5 leading-relaxed font-light">
                  When a defender follows a runner too deep, they break their team's straight defensive line, creating structural ruins.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
