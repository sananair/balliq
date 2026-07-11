import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Sparkles, ChevronRight, HelpCircle, Compass, Shield, Award, Heart, CheckCircle } from 'lucide-react';

// Import our interactive modular modules
import FootballSphere from './components/FootballSphere';
import PitchVisualizer from './components/PitchVisualizer';
import TacticalFormation from './components/TacticalFormation';
import PassingLaneSimulator from './components/PassingLaneSimulator';
import SpaceControl from './components/SpaceControl';
import GoalSequence from './components/GoalSequence';
import ReadTheGame from './components/ReadTheGame';
import FootballIQ from './components/FootballIQ';

export default function App() {
  // Hero section sequential text animation state
  const [heroStep, setHeroStep] = useState(1);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setHeroStep(2);
    }, 2800); // Transition to the next statement

    return () => {
      clearTimeout(timer1);
    };
  }, []);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Learning progress simulator
  const [progress, setProgress] = useState<string[]>([]);
  const toggleProgress = (section: string) => {
    if (progress.includes(section)) {
      setProgress(progress.filter(s => s !== section));
    } else {
      setProgress([...progress, section]);
    }
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen relative font-sans selection:bg-brand-teal/30 selection:text-brand-teal" id="balliq-app-root">
      
      {/* ----------------- FIXED PREMIUM HEADER NAVIGATION ----------------- */}
      <header id="main-navigation" className="fixed top-0 inset-x-0 bg-[#050505]/80 backdrop-blur-md z-50 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          
          {/* Logo with interactive ball graphic */}
          <button onClick={() => scrollToSection('hero-section')} className="flex items-center gap-3 focus:outline-none group">
            <div className="w-7 h-7 rounded-full bg-black border border-brand-teal flex items-center justify-center box-teal-glow transition-all duration-500 group-hover:scale-110">
              <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
            </div>
            <span className="text-xl font-light tracking-[0.3em] uppercase text-white group-hover:text-brand-teal transition-colors">
              Ball<span className="font-semibold text-brand-teal">IQ</span>
            </span>
          </button>

          {/* Core navigation links with premium tracking and thin font */}
          <nav className="hidden md:flex items-center gap-10" id="nav-menu">
            <button
              onClick={() => scrollToSection('section-football')}
              className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors font-medium"
            >
              01. The Ball
            </button>
            <button
              onClick={() => scrollToSection('section-pitch')}
              className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors font-medium"
            >
              02. The Pitch
            </button>
            <button
              onClick={() => scrollToSection('section-positions')}
              className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors font-medium"
            >
              03. Positions
            </button>
            <button
              onClick={() => scrollToSection('section-tactics')}
              className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors font-medium"
            >
              04. Tactics
            </button>
            <button
              onClick={() => scrollToSection('section-iq')}
              className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors font-medium"
            >
              05. Vision
            </button>
          </nav>

          {/* Action button in elegant theme style */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('section-cta')}
              className="px-6 py-2 border border-zinc-800 text-[10px] uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              Begin Experience
            </button>
          </div>

        </div>
      </header>

      {/* ----------------- HERO SECTION (CINEMATIC DOCUMENTARY STYLE) ----------------- */}
      <section
        id="hero-section"
        className="min-h-screen flex flex-col justify-between items-center relative overflow-hidden py-24 px-6"
      >
        {/* Subtle grid and spotlight background blur */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff01_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute inset-0 spotlight pointer-events-none" />
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-teal/5 blur-[130px] pointer-events-none" />

        {/* Space Spacer */}
        <div className="h-12" />

        {/* Core Hero Showcase: Rotating football overlaid on beautiful gradients & line markings */}
        <div className="flex flex-col items-center space-y-10 max-w-4xl text-center relative z-10" id="hero-main-showcase">
          
          <div className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80 select-none">
            {/* Elegant outer glow ring and shadow background */}
            <div className="absolute w-[120%] h-[120%] ball-gradient rounded-full opacity-20 blur-[4px]" />
            <div className="absolute w-full h-full ball-gradient rounded-full shadow-2xl" />
            
            {/* Abstract aesthetic line structures inside the sphere */}
            <div className="absolute inset-0 rounded-full overflow-hidden opacity-30">
              <div className="absolute top-1/4 left-1/4 w-20 h-20 border border-zinc-600 rotate-12" />
              <div className="absolute bottom-1/3 right-1/4 w-24 h-24 border border-zinc-500 -rotate-45" />
              <div className="absolute top-1/2 left-1/2 w-16 h-16 border border-zinc-700 rotate-90" />
            </div>

            {/* Rotating SVG overlay */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
              className="absolute inset-4 opacity-80"
            >
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Pentagonal patterns overlay */}
                <g stroke="#222" strokeWidth="0.6" fill="#111" opacity="0.85">
                  <polygon points="50,38 58,44 55,54 45,54 42,44" fill="#050505" stroke="#444" />
                  <polygon points="50,38 42,44 34,40 34,30 42,24 50,28" fill="none" />
                  <polygon points="50,38 58,44 66,40 66,30 58,24 50,28" fill="none" />
                  <polygon points="42,44 45,54 38,62 28,58 28,48 34,40" fill="none" />
                  <polygon points="58,44 55,54 62,62 72,58 72,48 66,40" fill="none" />
                  <polygon points="45,54 55,54 59,66 50,72 41,66" fill="none" />
                  
                  {/* Outlines */}
                  <polygon points="34,30 42,24 40,14 30,14 26,22" fill="#050505" stroke="#444" />
                  <polygon points="66,30 58,24 60,14 70,14 74,22" fill="#050505" stroke="#444" />
                </g>
              </svg>
            </motion.div>

            {/* Inner neon core */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-brand-teal box-teal-glow-strong" />
            
            {/* Elegant lighting specular ring around the ball */}
            <div className="absolute inset-0 rounded-full border border-white/10 pointer-events-none" />
          </div>

          {/* Sequential Cinematic Text Fade In */}
          <div className="min-h-[220px] flex flex-col justify-center items-center" id="hero-headlines">
            <div className="mb-4">
              <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-400 opacity-65 block">BallIQ Interactive</span>
            </div>

            <AnimatePresence mode="wait">
              {heroStep === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="flex flex-col items-center"
                >
                  <h1 className="text-5xl md:text-8xl font-extralight tracking-tight leading-[0.9] text-white">
                    Football isn't just <br />
                    <span className="text-zinc-600">watched.</span>
                  </h1>
                  <div className="mt-8 h-[1px] w-12 bg-brand-teal shadow-[0_0_10px_#00F5FF]" />
                </motion.div>
              ) : (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                  className="flex flex-col items-center space-y-6"
                >
                  <h1 className="text-5xl md:text-8xl font-extralight tracking-tight leading-[0.9] text-zinc-400">
                    It's <span className="text-white font-normal text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-200">understood.</span>
                  </h1>
                  
                  <div className="h-[1px] w-16 bg-brand-teal shadow-[0_0_10px_#00F5FF]" />

                  <p className="text-zinc-400 font-sans text-xs md:text-sm max-w-md mx-auto leading-relaxed tracking-wide font-light">
                    A premium museum-grade interactive guide that decodes the beautiful game into fluid coordinate space and real-time physical metrics.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Scroll down mouse graphic with hint */}
        <div className="flex flex-col items-center space-y-3 relative z-10 cursor-pointer" onClick={() => scrollToSection('section-football')} id="scroll-prompt">
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white to-transparent opacity-40" />
          <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-colors">
            Scroll to Begin
          </span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2.0 }}
            className="w-4 h-7 rounded-full border border-zinc-800 flex justify-center p-1"
          >
            <div className="w-1 h-1.5 rounded-full bg-brand-teal" />
          </motion.div>
        </div>

      </section>


      {/* ----------------- SECTION 1: MEET THE FOOTBALL ----------------- */}
      <section id="section-football" className="py-24 border-t border-zinc-900/60 bg-[#050505] relative scroll-mt-20">
        <FootballSphere />
        
        {/* Progress tracker button */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex justify-end">
          <button
            onClick={() => toggleProgress('football')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-mono tracking-wider uppercase transition-all ${
              progress.includes('football')
                ? 'bg-brand-teal/5 border-brand-teal/40 text-brand-teal box-teal-glow'
                : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {progress.includes('football') ? 'Completed Step 01' : 'Mark Step 01 Complete'}
          </button>
        </div>
      </section>


      {/* ----------------- SECTION 2: UNDERSTANDING THE PITCH ----------------- */}
      <section id="section-pitch" className="py-24 border-t border-zinc-900/60 bg-[#050505] scroll-mt-20">
        <PitchVisualizer />

        {/* Progress tracker button */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex justify-end">
          <button
            onClick={() => toggleProgress('pitch')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-mono tracking-wider uppercase transition-all ${
              progress.includes('pitch')
                ? 'bg-brand-teal/5 border-brand-teal/40 text-brand-teal box-teal-glow'
                : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {progress.includes('pitch') ? 'Completed Step 02' : 'Mark Step 02 Complete'}
          </button>
        </div>
      </section>


      {/* ----------------- SECTION 3: PLAYER POSITIONS ----------------- */}
      <section id="section-positions" className="py-24 border-t border-zinc-900/60 bg-[#050505] scroll-mt-20">
        <TacticalFormation />

        {/* Progress tracker button */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex justify-end">
          <button
            onClick={() => toggleProgress('positions')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-mono tracking-wider uppercase transition-all ${
              progress.includes('positions')
                ? 'bg-brand-teal/5 border-brand-teal/40 text-brand-teal box-teal-glow'
                : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {progress.includes('positions') ? 'Completed Step 03' : 'Mark Step 03 Complete'}
          </button>
        </div>
      </section>


      {/* ----------------- SECTION 4: HOW PASSING WORKS ----------------- */}
      <section id="section-passing" className="py-24 border-t border-zinc-900/60 bg-[#050505] scroll-mt-20">
        <PassingLaneSimulator />

        {/* Progress tracker button */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex justify-end">
          <button
            onClick={() => toggleProgress('passing')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-mono tracking-wider uppercase transition-all ${
              progress.includes('passing')
                ? 'bg-brand-teal/5 border-brand-teal/40 text-brand-teal box-teal-glow'
                : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {progress.includes('passing') ? 'Completed Step 04' : 'Mark Step 04 Complete'}
          </button>
        </div>
      </section>


      {/* ----------------- SECTION 5: FOOTBALL IS SPACE ----------------- */}
      <section id="section-space" className="py-24 border-t border-zinc-900/60 bg-[#050505] scroll-mt-20">
        <SpaceControl />

        {/* Progress tracker button */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex justify-end">
          <button
            onClick={() => toggleProgress('space')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-mono tracking-wider uppercase transition-all ${
              progress.includes('space')
                ? 'bg-brand-teal/5 border-brand-teal/40 text-brand-teal box-teal-glow'
                : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {progress.includes('space') ? 'Completed Step 05' : 'Mark Step 05 Complete'}
          </button>
        </div>
      </section>


      {/* ----------------- SECTION 6: HOW GOALS HAPPEN ----------------- */}
      <section id="section-goals" className="py-24 border-t border-zinc-900/60 bg-[#050505] scroll-mt-20">
        <GoalSequence />

        {/* Progress tracker button */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex justify-end">
          <button
            onClick={() => toggleProgress('goals')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-mono tracking-wider uppercase transition-all ${
              progress.includes('goals')
                ? 'bg-brand-teal/5 border-brand-teal/40 text-brand-teal box-teal-glow'
                : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {progress.includes('goals') ? 'Completed Step 06' : 'Mark Step 06 Complete'}
          </button>
        </div>
      </section>


      {/* ----------------- SECTION 7: READ THE GAME ----------------- */}
      <section id="section-tactics" className="py-24 border-t border-zinc-900/60 bg-[#050505] scroll-mt-20">
        <ReadTheGame />

        {/* Progress tracker button */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex justify-end">
          <button
            onClick={() => toggleProgress('tactics')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-mono tracking-wider uppercase transition-all ${
              progress.includes('tactics')
                ? 'bg-brand-teal/5 border-brand-teal/40 text-brand-teal box-teal-glow'
                : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {progress.includes('tactics') ? 'Completed Step 07' : 'Mark Step 07 Complete'}
          </button>
        </div>
      </section>


      {/* ----------------- SECTION 8: FOOTBALL IQ ----------------- */}
      <section id="section-iq" className="py-24 border-t border-zinc-900/60 bg-[#050505] scroll-mt-20">
        <FootballIQ />

        {/* Progress tracker button */}
        <div className="max-w-7xl mx-auto px-6 mt-12 flex justify-end">
          <button
            onClick={() => toggleProgress('iq')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-mono tracking-wider uppercase transition-all ${
              progress.includes('iq')
                ? 'bg-brand-teal/5 border-brand-teal/40 text-brand-teal box-teal-glow'
                : 'bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-white hover:border-zinc-700'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            {progress.includes('iq') ? 'Completed Step 08' : 'Mark Step 08 Complete'}
          </button>
        </div>
      </section>


      {/* ----------------- FINAL CALL TO ACTION ----------------- */}
      <section
        id="section-cta"
        className="py-32 bg-gradient-to-b from-[#050505] to-zinc-950 text-center relative overflow-hidden px-6 border-t border-zinc-900"
      >
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff01_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-brand-teal/5 blur-[100px] pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-12 relative z-10">
          
          {/* Transforming Ball logo element */}
          <div className="flex justify-center" id="final-animated-ball-logo">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
              className="w-32 h-32 relative shadow-[0_0_50px_rgba(0,245,255,0.15)] rounded-full border border-brand-teal/30"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-brand-teal" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" fill="#050505" stroke="currentColor" strokeWidth="1" />
                <polygon points="50,38 58,44 55,54 45,54 42,44" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="0.8" />
                <polygon points="50,38 42,44 34,40 34,30 42,24 50,28" fill="none" stroke="currentColor" strokeWidth="0.8" />
                <polygon points="50,38 58,44 66,40 66,30 58,24 50,28" fill="none" stroke="currentColor" strokeWidth="0.8" />
              </svg>
              {/* Inner shining dot */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-brand-teal box-teal-glow shadow-[0_0_15px_#00F5FF]" />
            </motion.div>
          </div>

          <div className="space-y-4" id="cta-headlines">
            <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">The Final Whistle</span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-white">
              Don't just watch football. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 font-serif italic font-normal">Understand it.</span>
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-md mx-auto leading-relaxed font-light">
              Your five-minute blueprint is complete. You now possess the visual tools to appreciate the true tactical mastery of the pitch.
            </p>
          </div>

          {/* Core Interactive CTAs */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4" id="cta-action-buttons">
            <button
              onClick={() => {
                alert("Welcome to BallIQ! You are now subscribed to receive our upcoming premium Masterclass modules.");
              }}
              className="w-full sm:w-auto px-8 py-4 bg-brand-teal text-black font-mono font-bold text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 box-teal-glow-strong hover:scale-105 active:scale-95"
            >
              Start Advanced Learning
            </button>
            <button
              onClick={() => scrollToSection('hero-section')}
              className="w-full sm:w-auto px-8 py-4 border border-zinc-800 hover:border-zinc-500 bg-zinc-950/40 text-white font-mono font-semibold text-xs uppercase tracking-widest transition-all"
            >
              Restart Exhibition
            </button>
          </div>

          {/* User progress scoreboard */}
          <div className="pt-8 border-t border-zinc-900 max-w-md mx-auto" id="user-progress-scoreboard">
            <div className="flex justify-between items-center text-xs font-mono text-zinc-500">
              <span>Your Exhibition Progress</span>
              <span className="text-brand-teal font-bold">{progress.length} of 8 Completed</span>
            </div>
            <div className="w-full h-1 bg-zinc-900 rounded-full mt-2 overflow-hidden">
              <motion.div
                animate={{ width: `${(progress.length / 8) * 100}%` }}
                className="h-full bg-brand-teal"
              />
            </div>
            <p className="text-[10px] font-mono text-zinc-600 mt-2">
              Mark sections complete as you scroll down to measure your Football IQ!
            </p>
          </div>

        </div>
      </section>


      {/* ----------------- FOOTER SECTION ----------------- */}
      <footer id="master-footer" className="bg-[#030303] border-t border-zinc-900/60 py-16 px-6 text-zinc-600 font-mono text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-4 flex flex-col gap-2">
            <span className="text-sm font-light tracking-[0.3em] uppercase text-zinc-300">
              BALL<span className="font-semibold text-brand-teal">IQ</span>
            </span>
            <p className="text-[10px] text-zinc-500 max-w-xs leading-relaxed font-light">
              The physics and coordinate choreography of professional football, visualized for the intellectual spectator.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-center gap-8" id="footer-coordinates">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">DENSE DATA MATRIX</span>
              <span className="text-[10px] text-zinc-400">8 SECTION SYSTEM</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">EXHIBITION VERSION</span>
              <span className="text-[10px] text-zinc-400 font-medium">v4.11.14 (VITE)</span>
            </div>
          </div>

          <div className="md:col-span-4 flex md:justify-end items-center gap-2 text-[10px]" id="footer-credit">
            <Award className="w-3.5 h-3.5 text-brand-teal" />
            <span className="text-zinc-500">Developed in AI Studio • Live Experience</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
