import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TACTICS_CARDS } from '../data';
import { RefreshCw, Play, Shield, Compass, Zap, HelpCircle } from 'lucide-react';

export default function ReadTheGame() {
  const [activeTacticId, setActiveTacticId] = useState(TACTICS_CARDS[0].id);
  const [isAnimating, setIsAnimating] = useState(false);

  // Trigger animation state whenever active tactic changes
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 1500); // 1.5s animation window
    return () => clearTimeout(timer);
  }, [activeTacticId]);

  const activeTactic = TACTICS_CARDS.find((t) => t.id === activeTacticId) || TACTICS_CARDS[0];

  const getTacticIcon = (id: string) => {
    switch (id) {
      case 'counter-attack':
        return <Zap className="w-4 h-4 text-brand-teal" />;
      case 'high-press':
        return <Compass className="w-4 h-4 text-brand-teal" />;
      case 'low-block':
        return <Shield className="w-4 h-4 text-brand-teal" />;
      case 'offside-trap':
        default:
        return <RefreshCw className="w-4 h-4 text-brand-teal" />;
    }
  };

  return (
    <div id="read-the-game-experience" className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Editorial Headline */}
      <div className="space-y-4 mb-16 text-center lg:text-left" id="read-header">
        <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">Section 07 // Reading the Grid</span>
        <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
          Five patterns. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400 font-serif italic font-normal">Every match.</span>
        </h2>
        <p className="text-neutral-400 text-sm md:text-base max-w-xl">
          Once you understand these five basic shapes of movement, you will never watch a football broadcast the same way again. The game transforms from twenty-two bodies into five fluid patterns.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="read-grid-layout">
        
        {/* Interactive Tactical Cards list (Left side column) */}
        <div className="lg:col-span-5 flex flex-col gap-4" id="tactic-cards-list">
          {TACTICS_CARDS.map((tactic) => {
            const isActive = tactic.id === activeTacticId;
            return (
              <button
                key={tactic.id}
                id={`tactic-card-btn-${tactic.id}`}
                onClick={() => setActiveTacticId(tactic.id)}
                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between space-y-4 relative overflow-hidden ${
                  isActive
                    ? 'bg-zinc-900/40 border-brand-teal/30 box-teal-glow'
                    : 'bg-transparent border-zinc-900/40 hover:bg-zinc-950/40 hover:border-zinc-800'
                }`}
              >
                {/* Visual accent indicator line */}
                {isActive && (
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-brand-teal" />
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {getTacticIcon(tactic.id)}
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                      SYSTEM FORM
                    </span>
                  </div>
                  <h3 className={`font-display text-lg font-bold transition-colors ${isActive ? 'text-brand-teal' : 'text-zinc-300'}`}>
                    {tactic.name}
                  </h3>
                  <p className="text-zinc-400 text-xs font-sans leading-relaxed font-light">
                    {tactic.description}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-zinc-900/40">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Core concept</span>
                  <span className={`text-[10px] font-mono font-semibold ${isActive ? 'text-brand-teal' : 'text-zinc-400'}`}>
                    {tactic.concept}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tactical Whiteboard Display (Right side column) */}
        <div className="lg:col-span-7 bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 flex flex-col justify-between min-h-[480px] relative overflow-hidden" id="tactic-whiteboard-panel">
          
          {/* Schematic visual grid lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-zinc-900/20 pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-zinc-900/20 pointer-events-none" />

          {/* Graphical Stage */}
          <div className="relative w-full aspect-[16/9] bg-black/40 rounded-2xl border border-zinc-900 p-4 overflow-hidden" id="whiteboard-stage">
            
            {/* Legend marker */}
            <div className="absolute top-4 left-4 flex gap-4 bg-zinc-950/80 border border-zinc-900 px-3 py-1.5 rounded-lg z-10" id="whiteboard-legend">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-teal animate-pulse" />
                <span className="text-[9px] font-mono text-zinc-400 uppercase">Attackers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="text-[9px] font-mono text-zinc-400 uppercase">Defenders</span>
              </div>
            </div>

            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={() => {
                  setIsAnimating(true);
                  setTimeout(() => setIsAnimating(false), 1500);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950/60 text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
              >
                <Play className="w-3 h-3 text-brand-teal" /> Animate Play
              </button>
            </div>

            {/* Dynamic visual links / connections showing space drift */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              {activeTactic.players.map((player) => {
                const startPos = player.initial;
                const endPos = player.active;

                return (
                  <g key={player.id} opacity="0.15">
                    {/* Trajectory arrow */}
                    <line
                      x1={`${startPos.x}%`} y1={`${startPos.y}%`}
                      x2={`${endPos.x}%`} y2={`${endPos.y}%`}
                      stroke={player.isAttacker ? "#00F5FF" : "#ef4444"}
                      strokeWidth="1"
                      strokeDasharray="2,2"
                    />
                  </g>
                );
              })}
            </svg>

            {/* RENDER DYNAMIC POSITION NODES */}
            {activeTactic.players.map((player) => {
              const startPos = player.initial;
              const endPos = player.active;

              // Smoothly transition between initial and active positions based on isAnimating state
              const targetX = isAnimating ? endPos.x : startPos.x;
              const targetY = isAnimating ? endPos.y : startPos.y;

              return (
                <motion.div
                  key={player.id}
                  animate={{ left: `${targetX}%`, top: `${targetY}%` }}
                  transition={{ type: 'spring', stiffness: 45, damping: 10 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center font-mono text-[8px] font-bold shadow-lg transition-all duration-300 ${
                      player.isAttacker
                        ? 'bg-zinc-950 text-brand-teal border-brand-teal/80 box-teal-glow'
                        : 'bg-red-950 text-red-400 border-red-500/50'
                    }`}
                  >
                    {player.isAttacker ? 'A' : 'D'}
                  </div>
                </motion.div>
              );
            })}

            {/* THE FOOTBALL DRIFTING */}
            <motion.div
              animate={{
                left: `${isAnimating ? activeTactic.ballActive.x : activeTactic.ballInitial.x}%`,
                top: `${isAnimating ? activeTactic.ballActive.y : activeTactic.ballInitial.y}%`
              }}
              transition={{ type: 'spring', stiffness: 50, damping: 12 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border border-brand-teal box-teal-glow-strong z-20 flex items-center justify-center"
            >
              <div className="w-1 h-1 rounded-full bg-black" />
            </motion.div>

          </div>

          {/* Educational summary overlay */}
          <div className="mt-8 bg-zinc-950/40 border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between space-y-4" id="whiteboard-analysis-panel">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                WHITEBOARD FOOTNOTE
              </span>
              <span className="text-xs font-mono text-brand-teal uppercase font-semibold">
                SYSTEM: {activeTactic.name}
              </span>
            </div>
            
            <p className="text-zinc-400 text-xs font-sans leading-relaxed font-light">
              {activeTactic.description}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
