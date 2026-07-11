import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ATTACK_STEPS } from '../data';
import { Play, Pause, ChevronRight, Goal } from 'lucide-react';

export default function GoalSequence() {
  const [activeStepId, setActiveStepId] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play interval loop
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStepId((prev) => {
          if (prev >= 4) {
            return 1; // loop back to 1
          }
          return prev + 1;
        });
      }, 3000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeStep = ATTACK_STEPS.find((s) => s.id === activeStepId) || ATTACK_STEPS[0];

  // Helper coordinate getters for players in the sequence
  const getPlayerPositions = (stepId: number) => {
    switch (stepId) {
      case 1:
        return {
          dm: { x: 30, y: 55 },
          am: { x: 42, y: 50 },
          rw: { x: 62, y: 30 },
          rb: { x: 32, y: 15 },
          st: { x: 78, y: 50 },
          gk: { x: 94, y: 50 }
        };
      case 2:
        return {
          dm: { x: 32, y: 55 },
          am: { x: 45, y: 50 },
          rw: { x: 65, y: 30 }, // Winger holding ball
          rb: { x: 55, y: 15 }, // Full-back overlapping!
          st: { x: 80, y: 48 },
          gk: { x: 94, y: 50 }
        };
      case 3:
        return {
          dm: { x: 35, y: 55 },
          am: { x: 48, y: 48 },
          rw: { x: 62, y: 40 },
          rb: { x: 84, y: 20 }, // Full-back deep on flank crossing
          st: { x: 86, y: 45 }, // Striker making run
          gk: { x: 92, y: 48 }
        };
      case 4:
        default:
        return {
          dm: { x: 38, y: 55 },
          am: { x: 52, y: 46 },
          rw: { x: 65, y: 45 },
          rb: { x: 86, y: 25 },
          st: { x: 94, y: 48 }, // Striker at final finish position
          gk: { x: 95, y: 55 } // Goalkeeper diving left
        };
    }
  };

  const players = getPlayerPositions(activeStepId);

  return (
    <div id="goal-sequence-experience" className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Header */}
      <div className="space-y-4 mb-16 text-center lg:text-left" id="goal-header">
        <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">Section 06 // The Anatomy of a Goal</span>
        <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
          Anatomy of a <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400 font-serif italic font-normal">Finish.</span>
        </h2>
        <p className="text-neutral-400 text-sm md:text-base max-w-xl">
          A goal is not a stroke of luck. It is the tactical progression of shifting numbers. Watch how four simple actions completely tear open a defense.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="goal-grid-layout">
        
        {/* Interactive Field View */}
        <div className="lg:col-span-8 bg-zinc-950/20 rounded-3xl border border-zinc-900 p-6 flex flex-col justify-between min-h-[440px] relative overflow-hidden" id="goal-visualizer-box">
          
          {/* Pitch markings */}
          <div className="absolute inset-0 border border-zinc-900/40 m-4 rounded-2xl pointer-events-none">
            <div className="absolute inset-y-0 right-0 w-[30%] border-l border-zinc-900/20" />
            <div className="absolute right-0 top-[25%] bottom-[25%] w-[16.5%] border-y border-l border-zinc-900/50" />
            <div className="absolute right-0 top-[35%] bottom-[35%] w-[5.5%] border-y border-l border-zinc-900/50" />
          </div>

          <div className="absolute top-6 left-6 z-10 flex gap-3" id="goal-play-controls">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-black/75 backdrop-blur-md text-[11px] font-mono uppercase tracking-wider text-white hover:border-zinc-600 transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-brand-teal fill-brand-teal" /> Pause Attack
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-brand-teal fill-brand-teal" /> Play Sequence
                </>
              )}
            </button>
          </div>

          {/* Minimal 2D tactical board */}
          <div className="relative w-full aspect-[16/9] bg-black/40 rounded-2xl border border-zinc-900 overflow-hidden" id="goal-board">
            
            {/* Playbook trajectory line overlays depending on active steps */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              {/* Step 1: DM to AM pass line */}
              {activeStepId >= 1 && (
                <path
                  d="M 30,55 Q 36,52 42,50"
                  fill="none"
                  stroke={activeStepId === 1 ? "#00F5FF" : "#222"}
                  strokeWidth="1.5"
                  strokeDasharray="3,1"
                  className="transition-colors duration-300"
                />
              )}
              {/* Step 2: AM to RW pass, and RB overlap run line */}
              {activeStepId >= 2 && (
                <>
                  {/* Pass line */}
                  <path
                    d="M 42,50 Q 53,40 65,30"
                    fill="none"
                    stroke={activeStepId === 2 ? "#00F5FF" : "#222"}
                    strokeWidth="1.5"
                    strokeDasharray="3,1"
                  />
                  {/* Overlap run curve */}
                  <path
                    d="M 32,15 C 45,12 50,12 55,15"
                    fill="none"
                    stroke="#444"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                  />
                </>
              )}
              {/* Step 3: RW to Overlapping RB pass, and RB Cross to Striker */}
              {activeStepId >= 3 && (
                <>
                  {/* RW to RB pass */}
                  <path
                    d="M 65,30 Q 74,25 84,20"
                    fill="none"
                    stroke="#222"
                    strokeWidth="1.2"
                  />
                  {/* Crossing arc curve */}
                  <path
                    d="M 84,20 Q 86,35 86,45"
                    fill="none"
                    stroke={activeStepId === 3 ? "#00F5FF" : "#222"}
                    strokeWidth="1.8"
                    className="drop-shadow-[0_0_6px_#00F5FF]"
                  />
                </>
              )}
              {/* Step 4: Finishing shot to net */}
              {activeStepId === 4 && (
                <path
                  d="M 86,45 L 96,48"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  className="drop-shadow-[0_0_10px_#ef4444]"
                />
              )}
            </svg>

            {/* RENDER TEAMMATES WITH COORDINATES TRANSITIONS */}
            {/* Defensive Midfielder (dm) */}
            <motion.div
              animate={{ left: `${players.dm.x}%`, top: `${players.dm.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className="w-6 h-6 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono text-[8px] text-zinc-400">
                DM
              </div>
            </motion.div>

            {/* Attacking Midfielder (am) */}
            <motion.div
              animate={{ left: `${players.am.x}%`, top: `${players.am.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className={`w-7 h-7 rounded-full border flex items-center justify-center font-mono text-[9px] font-bold transition-all duration-300 ${activeStepId === 1 ? 'bg-brand-teal text-black border-white' : 'bg-zinc-950/80 text-zinc-400 border-zinc-900'}`}>
                AM
              </div>
              <span className="text-[7px] font-mono mt-0.5 text-zinc-500">Playmaker</span>
            </motion.div>

            {/* Right Winger (rw) */}
            <motion.div
              animate={{ left: `${players.rw.x}%`, top: `${players.rw.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className={`w-7 h-7 rounded-full border flex items-center justify-center font-mono text-[9px] font-bold transition-all duration-300 ${activeStepId === 2 ? 'bg-brand-teal text-black border-white' : 'bg-zinc-950/80 text-zinc-400 border-zinc-900'}`}>
                RW
              </div>
            </motion.div>

            {/* Overlapping Right-Back (rb) */}
            <motion.div
              animate={{ left: `${players.rb.x}%`, top: `${players.rb.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className={`w-7 h-7 rounded-full border flex items-center justify-center font-mono text-[9px] font-bold transition-all duration-300 ${activeStepId === 3 ? 'bg-brand-teal text-black border-white box-teal-glow' : 'bg-zinc-950/80 text-zinc-400 border-zinc-900'}`}>
                RB
              </div>
              <span className="text-[7px] font-mono mt-0.5 text-zinc-500 whitespace-nowrap">Overlapping RB</span>
            </motion.div>

            {/* Striker (st) */}
            <motion.div
              animate={{ left: `${players.st.x}%`, top: `${players.st.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className={`w-7 h-7 rounded-full border flex items-center justify-center font-mono text-[9px] font-bold transition-all duration-300 ${activeStepId === 4 ? 'bg-brand-teal text-black border-white box-teal-glow' : 'bg-zinc-950/80 text-zinc-400 border-zinc-900'}`}>
                ST
              </div>
              <span className="text-[7px] font-mono mt-0.5 text-zinc-500 font-light">Finisher</span>
            </motion.div>

            {/* Goalkeeper (gk) */}
            <motion.div
              animate={{ left: `${players.gk.x}%`, top: `${players.gk.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className="w-6 h-6 rounded-full bg-red-950/30 border border-red-500/30 flex items-center justify-center font-mono text-[8px] text-red-400">
                GK
              </div>
            </motion.div>


            {/* THE BALL IN ATTACK - Glides to active step positions */}
            <motion.div
              animate={{ x: `${activeStep.ballPos.x}%`, y: `${activeStep.ballPos.y}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 14 }}
              style={{ left: 0, top: 0, x: '-50%', y: '-50%' }}
              className="absolute w-3.5 h-3.5 rounded-full bg-white border-2 border-brand-teal box-teal-glow flex items-center justify-center z-20 pointer-events-none shadow-[0_0_10px_#00F5FF]"
            >
              <div className="w-1 h-1 rounded-full bg-black" />
            </motion.div>

            {/* Simulated Goal explosion! */}
            <AnimatePresence>
              {activeStepId === 4 && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1.5, opacity: 0.35 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute right-0 top-[38%] bottom-[38%] w-12 bg-brand-teal blur-md rounded-l-full pointer-events-none"
                />
              )}
            </AnimatePresence>

          </div>

          {/* Stepper controls */}
          <div className="mt-4 flex justify-between items-center bg-zinc-950/40 border border-zinc-900 px-4 py-3 rounded-xl" id="goal-stepper-strip">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              Attacking Playbook
            </span>
            <div className="flex gap-2" id="goal-dots">
              {[1, 2, 3, 4].map((stepNum) => (
                <button
                  key={stepNum}
                  onClick={() => {
                    setActiveStepId(stepNum);
                    setIsPlaying(false);
                  }}
                  className={`w-8 h-8 rounded-full border font-mono text-xs transition-all duration-300 ${
                    activeStepId === stepNum
                      ? 'bg-brand-teal text-black border-white font-bold'
                      : 'bg-transparent border-zinc-800 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  0{stepNum}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Dynamic Card feedback on steps */}
        <div className="lg:col-span-4 flex flex-col justify-between" id="goal-feedback-wrapper">
          <div className="bg-zinc-950/20 rounded-3xl border border-zinc-900 p-8 h-full flex flex-col justify-between space-y-8" id="goal-step-feedback-card">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Goal className="w-4 h-4 text-brand-teal" />
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Playbook Analysis</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStepId}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <span className="text-xs font-mono text-brand-teal tracking-widest block uppercase">
                    Step {activeStep.id} of 4
                  </span>
                  <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                    {activeStep.name}
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm font-sans leading-relaxed font-light">
                    {activeStep.description}
                  </p>

                  <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
                    <span className="text-[11px] font-mono text-zinc-300 font-semibold uppercase tracking-wider">
                      {activeStep.actionText}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Football IQ footnote */}
            <div className="pt-6 border-t border-zinc-900" id="goal-tactical-footnote">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">System Integration</span>
              <p className="text-[11px] font-mono text-zinc-400 mt-1">
                A goal is 4 distinct coordinates executed in perfectly synchronized tempos.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
