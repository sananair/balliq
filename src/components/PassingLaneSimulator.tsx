import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PASSING_PLAYERS } from '../data';
import { Play, RotateCcw, AlertTriangle, CheckCircle, ShieldX } from 'lucide-react';

export default function PassingLaneSimulator() {
  const [ballPosition, setBallPosition] = useState({ x: 20, y: 50 }); // starts at "You"
  const [selectedPlayerId, setSelectedPlayerId] = useState('you');
  const [simulationResult, setSimulationResult] = useState<string>('');
  const [simulationStatus, setSimulationStatus] = useState<'idle' | 'success' | 'fail' | 'safe'>('idle');

  const handlePass = (player: typeof PASSING_PLAYERS[0]) => {
    setSelectedPlayerId(player.id);
    
    // Animate ball to player coordinates
    setBallPosition({ x: player.x, y: player.y });

    // Determine consequence of pass
    if (player.id === 'you') {
      setSimulationStatus('idle');
      setSimulationResult('');
      return;
    }

    if (player.status === 'open_run' && player.id === 'player-wing-run') {
      setSimulationStatus('success');
      setSimulationResult('Brilliant progressive play! The weighted pass glides perfectly into open space behind the defensive fullback. The winger sprints onto it, stretching the opposition block and unlocking a potential goal scoring chance.');
    } else if (player.id === 'player-back') {
      setSimulationStatus('safe');
      setSimulationResult('A mature, tactical choice. Passing backward recycles possession, forces the opponent to break their structured press to chase you, and resets the angle. Maintaining the ball is always better than forcing a bad pass.');
    } else if (player.status === 'marked') {
      setSimulationStatus('fail');
      setSimulationResult('Turnover! The striker was tightly marked from behind. The defender read the predictable trajectory, physically stepped in front, won the ball, and initiated an immediate dangerous counter-attack.');
    } else if (player.status === 'covered') {
      setSimulationStatus('fail');
      setSimulationResult('Intercepted! There is no open passing line. The defender standing in the channel intercepted the ball effortlessly before it could ever reach your midfielder. A blind forward pass.');
    }
  };

  const resetSimulator = () => {
    setBallPosition({ x: 20, y: 50 });
    setSelectedPlayerId('you');
    setSimulationStatus('idle');
    setSimulationResult('');
  };

  return (
    <div id="passing-lane-simulation" className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Editorial Headline Panel */}
      <div className="space-y-4 mb-16 text-center lg:text-left" id="passing-headline">
        <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">Section 04 // The Decision Matrix</span>
        <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
          Every pass <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400 font-serif italic font-normal">changes the game.</span>
        </h2>
        <p className="text-neutral-400 text-sm md:text-base max-w-xl">
          Complete beginners assume you must always kick the ball forward. Professionals know that forward is often a trap. The ball travels to where space will open, not where it is crowded.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="passing-interactive-grid">
        
        {/* Simulator Screen */}
        <div className="lg:col-span-8 bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 flex flex-col justify-between relative min-h-[440px] overflow-hidden" id="simulator-field-wrapper">
          
          {/* Pitch grass subtle details */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute inset-y-0 left-0 w-24 border-r border-zinc-900/30 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 border-l border-zinc-900/30 pointer-events-none" />

          {/* Graphical Tactical Field representing passes */}
          <div className="relative w-full aspect-[16/9] bg-black/50 backdrop-blur-sm rounded-2xl border border-zinc-900 p-4 overflow-hidden" id="simulation-canvas">
            
            {/* SVG Connecting Lanes & Interceptions */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              
              {/* Lane to Safety back */}
              <line
                x1="20%" y1="50%" x2="15%" y2="80%"
                stroke="#333333" strokeWidth="1.5" strokeDasharray="3,3"
                className="transition-all duration-300"
              />
              
              {/* Lane to Winger Run (Electric Cyan glow passing lane!) */}
              <motion.line
                x1="20%" y1="50%" x2="65%" y2="20%"
                stroke="#00F5FF" strokeWidth="2.5"
                className="drop-shadow-[0_0_8px_#00F5FF]"
                initial={{ strokeDasharray: "8,4" }}
                animate={{ strokeDashoffset: -20 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />

              {/* Blocked Lane to Covered Midfielder */}
              <line
                x1="20%" y1="50%" x2="45%" y2="40%"
                stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4,4"
                opacity="0.5"
              />

              {/* Lane to Marked Striker */}
              <line
                x1="20%" y1="50%" x2="75%" y2="50%"
                stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,2"
                opacity="0.7"
              />

              {/* Intercepting opponent marker visual helper */}
              <circle cx="33%" cy="45%" r="1.5" fill="#ef4444" />
              <line x1="33%" y1="45%" x2="35%" y2="48%" stroke="#ef4444" strokeWidth="1" opacity="0.6" />
            </svg>

            {/* Render passing players as nodes */}
            {PASSING_PLAYERS.map((player) => {
              const isSelected = player.id === selectedPlayerId;
              const isYou = player.id === 'you';
              
              // Styles depending on tactical state
              let nodeColor = 'border-zinc-800 bg-zinc-950/80 text-zinc-400';
              if (isYou) {
                nodeColor = 'bg-white text-black border-white';
              } else if (player.id === 'player-wing-run') {
                nodeColor = 'border-brand-teal/80 bg-zinc-950 text-brand-teal font-bold box-teal-glow';
              } else if (isSelected) {
                nodeColor = 'bg-brand-teal text-black border-white';
              }

              return (
                <button
                  key={player.id}
                  id={`pass-target-${player.id}`}
                  onClick={() => handlePass(player)}
                  style={{ left: `${player.x}%`, top: `${player.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-10"
                >
                  <div className="flex flex-col items-center">
                    
                    {/* Ring indicator */}
                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full border flex items-center justify-center text-xs transition-all duration-300 ${nodeColor} ${player.id === 'player-wing-run' ? 'hover:scale-110' : 'hover:border-white'}`}>
                      <span className="font-mono text-[10px] uppercase font-bold">
                        {isYou ? 'YOU' : player.id === 'player-wing-run' ? 'RUN' : player.id === 'player-back' ? 'SAFE' : 'FWD'}
                      </span>
                    </div>

                    {/* Simple node label */}
                    <span className="text-[9px] font-mono mt-1 text-zinc-400 group-hover:text-white transition-colors whitespace-nowrap bg-zinc-950/80 px-1.5 py-0.5 rounded border border-zinc-900">
                      {player.role}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Intercepting Opponent Node physically representing the threat */}
            <div className="absolute top-[41%] left-[33%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-5 h-5 rounded-full bg-red-950/60 border border-red-500/60 flex items-center justify-center text-[8px] text-red-400 font-mono">
                X
              </div>
              <span className="text-[8px] font-mono text-red-500 block text-center mt-1">Blocker</span>
            </div>

            {/* Opponent backing striker marking */}
            <div className="absolute top-[49%] left-[81%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-5 h-5 rounded-full bg-red-950/60 border border-red-500/40 flex items-center justify-center text-[8px] text-red-400 font-mono">
                D
              </div>
              <span className="text-[8px] font-mono text-red-500 block text-center mt-1">Marker</span>
            </div>

            {/* THE FOOTBALL - Animated circle sliding between players */}
            <motion.div
              animate={{ x: `${ballPosition.x}%`, y: `${ballPosition.y}%` }}
              transition={{ type: 'spring', stiffness: 85, damping: 15 }}
              style={{ left: 0, top: 0, x: '-50%', y: '-50%' }}
              className="absolute w-4 h-4 rounded-full bg-white border-2 border-brand-teal box-teal-glow-strong flex items-center justify-center z-20 pointer-events-none shadow-[0_0_12px_rgba(0,245,255,0.8)]"
            >
              {/* Inner core */}
              <div className="w-1.5 h-1.5 rounded-full bg-black" />
            </motion.div>

          </div>

          {/* Quick status report footer */}
          <div className="mt-4 flex justify-between items-center" id="passing-action-strip">
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              TAP TARGET NODES TO EXECUTE PASS ACTION
            </p>
            {selectedPlayerId !== 'you' && (
              <button
                onClick={resetSimulator}
                className="flex items-center gap-1.5 text-[10px] font-mono text-brand-teal bg-brand-teal/5 px-2.5 py-1 rounded-full border border-brand-teal/10 hover:bg-brand-teal/15 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Ball Position
              </button>
            )}
          </div>

        </div>

        {/* Dynamic Tactical Explanation Card */}
        <div className="lg:col-span-4 flex flex-col justify-between" id="passing-feedback-card">
          <div className="bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 h-full flex flex-col justify-between space-y-8" id="tactical-matrix-outcome">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Analysis Matrix</span>
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                Evaluate the Lane
              </h3>
              
              <AnimatePresence mode="wait">
                {simulationStatus === 'idle' ? (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
                      You are in midfield with defenders closing in. Your striker is forward, but heavily marked. Your fullback back-pass option is safe but conservative. Your left midfielder is blocked. Your winger is sprinting into a pocket of space on the flank.
                    </p>
                    <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-900 flex items-center gap-3">
                      <Play className="w-4 h-4 text-brand-teal animate-pulse" />
                      <span className="text-[11px] font-mono text-zinc-400">Click a target node to trigger the tactical play</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedPlayerId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    {/* Status badge */}
                    {simulationStatus === 'success' && (
                      <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-mono font-semibold">
                        <CheckCircle className="w-3.5 h-3.5" /> PROGRESSIVE PROGRESS
                      </div>
                    )}
                    {simulationStatus === 'safe' && (
                      <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full text-xs font-mono font-semibold">
                        <CheckCircle className="w-3.5 h-3.5" /> RECYCLE POSSESSION
                      </div>
                    )}
                    {simulationStatus === 'fail' && (
                      <div className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-semibold">
                        <ShieldX className="w-3.5 h-3.5" /> INTERCEPTED / TURNOVER
                      </div>
                    )}

                    <h4 className="text-lg font-display font-semibold text-white">
                      Pass to {PASSING_PLAYERS.find(p => p.id === selectedPlayerId)?.name}
                    </h4>

                    <p className="text-zinc-300 text-xs md:text-sm leading-relaxed font-light">
                      {simulationResult}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Graphic footnote displaying tactical IQ formula */}
            <div className="pt-6 border-t border-zinc-900" id="tactical-iq-formula">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">Pro Tactical IQ Formula</span>
              <p className="text-[11px] font-mono text-brand-teal mt-1">
                Value = Progressiveness × BallRetentionProbability
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
