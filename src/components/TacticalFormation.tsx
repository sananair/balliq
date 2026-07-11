import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PLAYER_POSITIONS } from '../data';
import { ShieldAlert, Sparkles, Footprints, Target } from 'lucide-react';

export default function TacticalFormation() {
  const [activePlayerId, setActivePlayerId] = useState(PLAYER_POSITIONS[10].id); // default to Striker (st)

  const activePlayer = PLAYER_POSITIONS.find((p) => p.id === activePlayerId) || PLAYER_POSITIONS[10];

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'goalkeeper':
        return <ShieldAlert className="w-4 h-4 text-brand-teal" />;
      case 'defense':
        return <Footprints className="w-4 h-4 text-brand-teal" />;
      case 'midfield':
        return <Sparkles className="w-4 h-4 text-brand-teal" />;
      case 'attack':
        return <Target className="w-4 h-4 text-brand-teal" />;
      default:
        return <Target className="w-4 h-4 text-brand-teal" />;
    }
  };

  return (
    <div id="player-positions-experience" className="max-w-7xl mx-auto px-6 py-12">
      {/* Visual Editorial Heading */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16" id="positions-header-grid">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">Section 03 // The Orchestra</span>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
            Eleven roles. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500 font-serif italic font-normal">One choreography.</span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed font-sans">
            Hover or tap any node on the coordinate board. Every position possesses one unique mandate — but every action is synchronized with the remaining ten.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="positions-visualizer-grid">
        
        {/* Playmaker Card Column */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6 order-2 lg:order-1" id="positions-sidebar">
          
          {/* Quick instructions */}
          <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex gap-3 items-center">
            <span className="w-2 h-2 rounded-full bg-brand-teal animate-ping flex-shrink-0" />
            <p className="text-[11px] font-mono text-zinc-400">
              Interactive Blueprint: Tap player circles to dissect their role
            </p>
          </div>

          {/* Active Player Card with clean, premium layout */}
          <div className="bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 flex-1 flex flex-col justify-between relative overflow-hidden box-teal-glow" id="active-player-details-card">
            
            {/* Background design elements */}
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-brand-teal/5 blur-3xl pointer-events-none" />

            <div className="space-y-6" id="active-player-main-info">
              <div className="flex justify-between items-start">
                <div className="bg-brand-teal/10 px-3 py-1 rounded-full border border-brand-teal/20 flex items-center gap-2">
                  {getRoleIcon(activePlayer.role)}
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-teal font-semibold">
                    {activePlayer.role}
                  </span>
                </div>
                <span className="text-4xl font-mono font-bold text-zinc-800 tracking-tighter">
                  {activePlayer.abbreviation}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl font-display font-bold text-white tracking-tight">
                  {activePlayer.name}
                </h3>
                <p className="text-brand-teal font-serif italic text-base">
                  "{activePlayer.oneLiner}"
                </p>
              </div>

              <p className="text-zinc-400 text-xs md:text-sm font-sans leading-relaxed pt-2">
                {activePlayer.description}
              </p>
            </div>

            {/* Tactician stats footnote */}
            <div className="pt-8 border-t border-zinc-900 mt-6 grid grid-cols-2 gap-4" id="active-player-stats-grid">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">Formation Grid</span>
                <span className="text-xs font-mono text-zinc-400 font-semibold">
                  X: {activePlayer.coordinates.x}% / Y: {activePlayer.coordinates.y}%
                </span>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">System Value</span>
                <span className="text-xs font-mono text-zinc-400 font-semibold">Critical Asset</span>
              </div>
            </div>

          </div>
        </div>

        {/* 4-3-3 Interactive Tactical Canvas */}
        <div className="lg:col-span-8 bg-zinc-950/20 rounded-3xl border border-zinc-900 p-6 flex items-center justify-center min-h-[460px] relative order-1 lg:order-2 overflow-hidden" id="formation-field-card">
          
          {/* Pitch markings */}
          <div className="absolute inset-0 border border-zinc-900/40 m-4 rounded-2xl opacity-60 pointer-events-none">
            {/* Center line */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l border-zinc-900/40" />
            {/* Center circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-zinc-900/40" />
            {/* Penalty box left */}
            <div className="absolute left-0 top-[20%] bottom-[20%] w-[16.5%] border-y border-r border-zinc-900/40" />
            {/* Penalty box right */}
            <div className="absolute right-0 top-[20%] bottom-[20%] w-[16.5%] border-y border-l border-zinc-900/40" />
          </div>

          {/* Grid visual overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

          {/* Player Nodes Container */}
          <div className="relative w-full aspect-[4/3] max-w-2xl" id="players-tactical-map">
            
            {/* Dynamic Connecting pass-lines */}
            <svg className="absolute inset-0 w-full h-full text-zinc-900 stroke-current stroke-[0.3] pointer-events-none" fill="none">
              {/* Backline link */}
              <line x1="8%" y1="50%" x2="25%" y2="35%" />
              <line x1="8%" y1="50%" x2="25%" y2="65%" />
              <line x1="25%" y1="35%" x2="30%" y2="15%" />
              <line x1="25%" y1="65%" x2="30%" y2="85%" />
              
              {/* Backline to Midfield links */}
              <line x1="25%" y1="35%" x2="45%" y2="50%" />
              <line x1="25%" y1="65%" x2="45%" y2="50%" />
              <line x1="30%" y1="15%" x2="62%" y2="30%" />
              <line x1="30%" y1="85%" x2="62%" y2="70%" />

              {/* Midfield links */}
              <line x1="45%" y1="50%" x2="62%" y2="32%" />
              <line x1="45%" y1="50%" x2="62%" y2="68%" />

              {/* Midfield to attack links */}
              <line x1="62%" y1="32%" x2="80%" y2="20%" />
              <line x1="62%" y1="68%" x2="80%" y2="80%" />
              <line x1="62%" y1="32%" x2="88%" y2="50%" />
              <line x1="62%" y1="68%" x2="88%" y2="50%" />
              <line x1="80%" y1="20%" x2="88%" y2="50%" />
              <line x1="80%" y1="80%" x2="88%" y2="50%" />
            </svg>

            {/* Render interactive player dots */}
            {PLAYER_POSITIONS.map((player) => {
              const isActive = player.id === activePlayerId;
              return (
                <button
                  key={player.id}
                  id={`player-node-${player.id}`}
                  onClick={() => setActivePlayerId(player.id)}
                  onMouseEnter={() => setActivePlayerId(player.id)}
                  style={{
                    left: `${player.coordinates.x}%`,
                    top: `${player.coordinates.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute group z-10 focus:outline-none"
                >
                  <div className="relative flex items-center justify-center">
                    
                    {/* Ring glow for active or hovered player */}
                    {isActive ? (
                      <motion.div
                        layoutId="activeGlow"
                        className="absolute w-12 h-12 rounded-full bg-brand-teal/25 border border-brand-teal/40"
                        animate={{ scale: [0.9, 1.2, 0.9] }}
                        transition={{ repeat: Infinity, duration: 2.2 }}
                      />
                    ) : (
                      <div className="absolute w-10 h-10 rounded-full bg-transparent border border-transparent group-hover:border-zinc-800 transition-all duration-300" />
                    )}

                    {/* Outer pulse indicator */}
                    <span className={`absolute inline-flex h-full w-full rounded-full bg-brand-teal/5 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`} />

                    {/* Central player bead */}
                    <div
                      className={`w-7 h-7 md:w-8 md:h-8 rounded-full border flex items-center justify-center font-mono text-[9px] md:text-xs font-bold transition-all duration-300 shadow-lg ${
                        isActive
                          ? 'bg-brand-teal text-black border-white'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-900 group-hover:border-zinc-500 group-hover:text-white'
                      }`}
                    >
                      {player.abbreviation}
                    </div>

                    {/* Tiny visual badge indicating attacker vs defender */}
                    <div className={`absolute -bottom-1 right-0 w-2 h-2 rounded-full border border-zinc-950 ${player.role === 'attack' ? 'bg-amber-400' : player.role === 'midfield' ? 'bg-brand-teal' : player.role === 'defense' ? 'bg-blue-400' : 'bg-neutral-300'}`} />
                  </div>
                </button>
              );
            })}

          </div>

          {/* Decorative field watermark */}
          <div className="absolute bottom-4 right-6 text-[10px] font-mono text-zinc-600 tracking-wider uppercase pointer-events-none">
            Tactical System: 4-3-3 Attack Pivot
          </div>

        </div>

      </div>
    </div>
  );
}
