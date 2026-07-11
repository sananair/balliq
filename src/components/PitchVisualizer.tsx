import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PITCH_ZONES } from '../data';
import { Crosshair, HelpCircle } from 'lucide-react';

export default function PitchVisualizer() {
  const [activeZoneId, setActiveZoneId] = useState(PITCH_ZONES[0].id);

  const activeZone = PITCH_ZONES.find((z) => z.id === activeZoneId) || PITCH_ZONES[0];

  return (
    <div id="understanding-the-pitch-experience" className="max-w-7xl mx-auto px-6 py-12">
      {/* Header section with massive headlines */}
      <div className="space-y-4 mb-16 text-center lg:text-left" id="pitch-header">
        <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">Section 02 // The Battlefield</span>
        <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
          105 by 68 metres. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500 font-serif italic font-normal">A world in a rectangle.</span>
        </h2>
        <p className="text-neutral-400 text-sm md:text-base font-sans max-w-xl">
          The dimensions are standardized, but the spaces are relative. To the untrained eye, it is grass. To a master tactician, it is divided coordinates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="pitch-grid-layout">
        
        {/* Interactive Vector Pitch Container */}
        <div className="lg:col-span-8 bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 flex flex-col justify-between min-h-[420px] relative overflow-hidden" id="interactive-pitch-card">
          
          {/* Subtle Gridlines for tech aesthetic */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

          {/* Core Interactive SVG Pitch */}
          <div className="relative w-full aspect-[105/68] bg-black/40 rounded-xl border border-zinc-900 p-4 box-teal-glow">
            <svg
              viewBox="0 0 105 68"
              className="w-full h-full text-zinc-800"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer boundary line */}
              <rect x="2" y="2" width="101" height="64" fill="none" stroke="currentColor" strokeWidth="0.4" />

              {/* Goal nets (minimalist outline) */}
              <rect x="-0.5" y="26" width="2.5" height="16" fill="none" stroke="currentColor" strokeWidth="0.2" opacity="0.4" />
              <rect x="103" y="26" width="2.5" height="16" fill="none" stroke="currentColor" strokeWidth="0.2" opacity="0.4" />

              {/* Centre Line */}
              <line x1="52.5" y1="2" x2="52.5" y2="66" stroke="currentColor" strokeWidth="0.4" />
              
              {/* Centre Spot */}
              <circle cx="52.5" cy="34" r="0.8" fill="currentColor" />

              {/* Center Circle Outline */}
              <circle cx="52.5" cy="34" r="9.15" fill="none" stroke="currentColor" strokeWidth="0.4" />

              {/* Left Penalty Area */}
              <rect x="2" y="14" width="16.5" height="40" fill="none" stroke="currentColor" strokeWidth="0.4" />
              {/* Left Goal Area (6 yards) */}
              <rect x="2" y="25" width="5.5" height="18" fill="none" stroke="currentColor" strokeWidth="0.4" />
              {/* Left Penalty Spot */}
              <circle cx="13" cy="34" r="0.6" fill="currentColor" />
              {/* Left Penalty Arc */}
              <path d="M 18.5 28.5 A 9.15 9.15 0 0 1 18.5 39.5" fill="none" stroke="currentColor" strokeWidth="0.4" />

              {/* Right Penalty Area */}
              <rect x="86.5" y="14" width="16.5" height="40" fill="none" stroke="currentColor" strokeWidth="0.4" />
              {/* Right Goal Area (6 yards) */}
              <rect x="97.5" y="25" width="5.5" height="18" fill="none" stroke="currentColor" strokeWidth="0.4" />
              {/* Right Penalty Spot */}
              <circle cx="92" cy="34" r="0.6" fill="currentColor" />
              {/* Right Penalty Arc */}
              <path d="M 86.5 28.5 A 9.15 9.15 0 0 0 86.5 39.5" fill="none" stroke="currentColor" strokeWidth="0.4" />

              {/* Corner Arcs */}
              <path d="M 2 3 A 1 1 0 0 0 3 2" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <path d="M 2 65 A 1 1 0 0 1 3 66" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <path d="M 103 3 A 1 1 0 0 1 102 2" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <path d="M 103 65 A 1 1 0 0 0 102 66" fill="none" stroke="currentColor" strokeWidth="0.4" />


              {/* ACTIVE HIGHLIGHT OVERLAY - Drawn on top with Electric Teal glowing lines */}
              {/* Highlight Halfway Line */}
              {activeZoneId === 'halfway-line' && (
                <motion.line
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  x1="52.5" y1="2" x2="52.5" y2="66"
                  stroke="#00F5FF"
                  strokeWidth="0.8"
                  className="drop-shadow-[0_0_8px_#00F5FF]"
                />
              )}

              {/* Highlight Centre Circle */}
              {activeZoneId === 'centre-circle' && (
                <motion.circle
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  cx="52.5" cy="34" r="9.15"
                  fill="rgba(0, 245, 255, 0.04)"
                  stroke="#00F5FF"
                  strokeWidth="0.8"
                  className="drop-shadow-[0_0_8px_#00F5FF]"
                />
              )}

              {/* Highlight Penalty Box */}
              {activeZoneId === 'penalty-box' && (
                <>
                  <motion.rect
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    x="86.5" y="14" width="16.5" height="40"
                    fill="rgba(0, 245, 255, 0.03)"
                    stroke="#00F5FF"
                    strokeWidth="0.8"
                    className="drop-shadow-[0_0_8px_#00F5FF]"
                  />
                  <motion.rect
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    x="2" y="14" width="16.5" height="40"
                    fill="rgba(0, 245, 255, 0.01)"
                    stroke="#00F5FF"
                    strokeWidth="0.4"
                    opacity="0.6"
                  />
                </>
              )}

              {/* Highlight Goal Area */}
              {activeZoneId === 'goal-area' && (
                <>
                  <motion.rect
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    x="97.5" y="25" width="5.5" height="18"
                    fill="rgba(0, 245, 255, 0.04)"
                    stroke="#00F5FF"
                    strokeWidth="0.8"
                    className="drop-shadow-[0_0_8px_#00F5FF]"
                  />
                  <motion.rect
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    x="2" y="25" width="5.5" height="18"
                    fill="none"
                    stroke="#00F5FF"
                    strokeWidth="0.4"
                    opacity="0.5"
                  />
                </>
              )}

              {/* Highlight Corner Arc */}
              {activeZoneId === 'corner-arc' && (
                <g className="drop-shadow-[0_0_8px_#00F5FF]">
                  <motion.path
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    d="M 2 3 A 1 1 0 0 0 3 2"
                    fill="none"
                    stroke="#00F5FF"
                    strokeWidth="0.8"
                  />
                  <motion.path
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    d="M 2 65 A 1 1 0 0 1 3 66"
                    fill="none"
                    stroke="#00F5FF"
                    strokeWidth="0.8"
                  />
                  <motion.path
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    d="M 103 3 A 1 1 0 0 1 102 2"
                    fill="none"
                    stroke="#00F5FF"
                    strokeWidth="0.8"
                  />
                  <motion.path
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    d="M 103 65 A 1 1 0 0 0 102 66"
                    fill="none"
                    stroke="#00F5FF"
                    strokeWidth="0.8"
                  />
                </g>
              )}
            </svg>
          </div>

          {/* Mini overlay indicating active tactical zone */}
          <div className="mt-4 flex justify-between items-center bg-zinc-950/80 border border-zinc-900 px-4 py-3 rounded-xl backdrop-blur-sm" id="pitch-active-tag">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Tactical Focus Point</span>
            </div>
            <span className="text-xs font-mono text-brand-teal font-semibold">{activeZone.name}</span>
          </div>
        </div>

        {/* Tactical Control Room (Selector Columns) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6" id="pitch-controls-column">
          <div className="space-y-3" id="pitch-zones-list">
            {PITCH_ZONES.map((zone) => {
              const isActive = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  id={`pitch-zone-btn-${zone.id}`}
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                    isActive
                      ? 'bg-zinc-900/40 border-brand-teal/30 box-teal-glow'
                      : 'bg-transparent border-zinc-900/40 hover:bg-zinc-950/40 hover:border-zinc-800'
                  }`}
                >
                  <div>
                    <h3 className={`font-display text-sm font-semibold transition-colors ${isActive ? 'text-brand-teal' : 'text-zinc-300'}`}>
                      {zone.name}
                    </h3>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">{zone.tagline}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${isActive ? 'bg-brand-teal' : 'bg-zinc-800'}`} />
                </button>
              );
            })}
          </div>

          {/* Dynamic description of active zone with glass card style */}
          <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/30 relative overflow-hidden" id="pitch-zone-detail-card">
            <div className="absolute top-0 right-0 p-3 text-zinc-800 pointer-events-none">
              <Crosshair className="w-12 h-12 stroke-[0.5]" />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZoneId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-2 relative z-10"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand-teal">{activeZone.tagline}</span>
                <h4 className="text-xl font-display font-bold text-white">{activeZone.name}</h4>
                <p className="text-zinc-400 text-xs font-sans leading-relaxed">
                  {activeZone.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
