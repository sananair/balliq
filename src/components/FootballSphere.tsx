import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FOOTBALL_SPECS } from '../data';
import { Activity, Shield, Scale, CircleDot } from 'lucide-react';

export default function FootballSphere() {
  const [selectedSpec, setSelectedSpec] = useState(FOOTBALL_SPECS[0]);
  const [isRotating, setIsRotating] = useState(true);

  // Map icons to specs
  const getIcon = (id: string) => {
    switch (id) {
      case 'circumference':
        return <CircleDot className="w-5 h-5 text-brand-teal" />;
      case 'weight':
        return <Scale className="w-5 h-5 text-brand-teal" />;
      case 'panels':
        return <Shield className="w-5 h-5 text-brand-teal" />;
      case 'pressure':
        return <Activity className="w-5 h-5 text-brand-teal" />;
      default:
        return <CircleDot className="w-5 h-5 text-brand-teal" />;
    }
  };

  return (
    <div id="meet-the-football-experience" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto px-6 py-12">
      
      {/* Editorial Content Column */}
      <div className="lg:col-span-5 space-y-8" id="football-editorial-column">
        <div className="space-y-4">
          <span className="text-xs font-mono tracking-widest text-brand-teal uppercase block">Section 01 // The Instrument</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight leading-none text-white">
            Meet the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400 font-serif italic font-normal">football.</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-md font-sans leading-relaxed">
            Twenty hexagons. Twelve pentagons. A shape so ordinary you've stopped seeing it. Look again — it's a machine for controlled chaos.
          </p>
        </div>

        {/* Specs selector list */}
        <div className="space-y-3" id="football-specs-selector">
          {FOOTBALL_SPECS.map((spec) => {
            const isSelected = spec.id === selectedSpec.id;
            return (
              <button
                key={spec.id}
                id={`spec-btn-${spec.id}`}
                onClick={() => setSelectedSpec(spec)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-start gap-4 ${
                  isSelected
                    ? 'bg-zinc-900/60 border-brand-teal/40 box-teal-glow backdrop-blur-sm'
                    : 'bg-transparent border-zinc-900 hover:bg-zinc-950/40 hover:border-zinc-800'
                }`}
              >
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-brand-teal/10' : 'bg-zinc-900/50'}`}>
                  {getIcon(spec.id)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-display font-medium text-white text-sm">{spec.title}</h4>
                    <span className="font-mono text-xs text-brand-teal font-semibold">
                      {spec.value} {spec.metric}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-xs mt-1 font-sans leading-relaxed">
                    {spec.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Visualizer Column */}
      <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[500px]" id="football-render-column">
        
        {/* Glow Backgrounds */}
        <div className="absolute w-[400px] h-[400px] rounded-full bg-brand-teal/5 blur-[120px] pointer-events-none" />
        <div className="absolute w-[250px] h-[250px] rounded-full bg-white/2 blur-[80px] pointer-events-none" />

        {/* Controls */}
        <div className="absolute top-0 right-4 z-10 flex gap-3" id="football-canvas-controls">
          <button
            onClick={() => setIsRotating(!isRotating)}
            className="px-3 py-1.5 rounded-full border border-neutral-800 bg-black/50 backdrop-blur text-[10px] font-mono uppercase tracking-wider text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors"
          >
            {isRotating ? 'Pause Rotation' : 'Spin Ball'}
          </button>
        </div>

        {/* Elegant SVG Football Sphere */}
        <div className="relative w-[340px] h-[340px] md:w-[420px] md:h-[420px] cursor-grab active:cursor-grabbing">
          
          <motion.div
            animate={isRotating ? { rotate: 360 } : { rotate: 0 }}
            transition={isRotating ? { repeat: Infinity, duration: 25, ease: 'linear' } : { duration: 0.5 }}
            className="w-full h-full relative"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Spherical shadow/highlight gradients */}
                <radialGradient id="sphereGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="40%" stopColor="#e5e5e5" />
                  <stop offset="75%" stopColor="#999999" />
                  <stop offset="100%" stopColor="#1a1a1a" />
                </radialGradient>
                
                <radialGradient id="specularGlow" cx="30%" cy="30%" r="40%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>

                <radialGradient id="shadowOverlay" cx="50%" cy="50%" r="50%">
                  <stop offset="60%" stopColor="#000000" stopOpacity="0" />
                  <stop offset="90%" stopColor="#000000" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.95" />
                </radialGradient>
              </defs>

              {/* Main Sphere Body */}
              <circle cx="50" cy="50" r="45" fill="url(#sphereGrad)" />

              {/* Hexagon & Pentagon Pattern Overlays (Spherically mapped feeling) */}
              <g stroke="#222222" strokeWidth="0.5" fill="#121212" opacity="0.9">
                {/* Center Pentagon */}
                <polygon points="50,38 58,44 55,54 45,54 42,44" fill="#000000" stroke="#333" strokeWidth="0.4" />

                {/* Surrounding Hexagons */}
                {/* Top Hexagon */}
                <polygon points="50,38 42,44 34,40 34,30 42,24 50,28" fill="#fafafa" />
                <polygon points="50,38 58,44 66,40 66,30 58,24 50,28" fill="#fafafa" />

                {/* Left/Bottom Hexagons */}
                <polygon points="42,44 45,54 38,62 28,58 28,48 34,40" fill="#fafafa" />
                <polygon points="58,44 55,54 62,62 72,58 72,48 66,40" fill="#fafafa" />

                {/* Bottom Center Hexagon */}
                <polygon points="45,54 55,54 59,66 50,72 41,66" fill="#fafafa" />

                {/* Peripheral Pentagons */}
                <polygon points="34,30 42,24 40,14 30,14 26,22" fill="#000000" />
                <polygon points="66,30 58,24 60,14 70,14 74,22" fill="#000000" />
                <polygon points="28,58 28,48 18,44 12,52 18,60" fill="#000000" />
                <polygon points="72,58 72,48 82,44 88,52 82,60" fill="#000000" />
                <polygon points="38,62 41,66 36,76 26,74 24,65" fill="#000000" />
                <polygon points="62,62 59,66 64,76 74,74 76,65" fill="#000000" />
              </g>

              {/* 3D Curved Shadow Overlay */}
              <circle cx="50" cy="50" r="45" fill="url(#shadowOverlay)" />
              <circle cx="50" cy="50" r="45" fill="url(#specularGlow)" />
            </svg>
          </motion.div>

          {/* Interactive Pulsing Hotspots (Absolute overlay) */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Hotspot 1: Circumference (near center-top-left) */}
            <div className="absolute top-[32%] left-[30%] pointer-events-auto">
              <button
                onClick={() => setSelectedSpec(FOOTBALL_SPECS[0])}
                className="group relative flex items-center justify-center w-6 h-6 focus:outline-none"
              >
                <span className={`absolute inline-flex h-full w-full rounded-full bg-brand-teal/40 opacity-75 ${selectedSpec.id === 'circumference' ? 'animate-ping' : 'animate-pulse'}`} />
                <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border border-white transition-all duration-300 ${selectedSpec.id === 'circumference' ? 'bg-brand-teal scale-125' : 'bg-black group-hover:bg-brand-teal'}`} />
                {/* Hover Tooltip */}
                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 text-[10px] font-mono text-brand-teal px-2 py-0.5 rounded border border-neutral-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Circumference
                </span>
              </button>
            </div>

            {/* Hotspot 2: Weight (near bottom-right) */}
            <div className="absolute bottom-[28%] right-[25%] pointer-events-auto">
              <button
                onClick={() => setSelectedSpec(FOOTBALL_SPECS[1])}
                className="group relative flex items-center justify-center w-6 h-6 focus:outline-none"
              >
                <span className={`absolute inline-flex h-full w-full rounded-full bg-brand-teal/40 opacity-75 ${selectedSpec.id === 'weight' ? 'animate-ping' : 'animate-pulse'}`} />
                <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border border-white transition-all duration-300 ${selectedSpec.id === 'weight' ? 'bg-brand-teal scale-125' : 'bg-black group-hover:bg-brand-teal'}`} />
                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 text-[10px] font-mono text-brand-teal px-2 py-0.5 rounded border border-neutral-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Weight
                </span>
              </button>
            </div>

            {/* Hotspot 3: Structure/Panels (near center-right) */}
            <div className="absolute top-[48%] right-[32%] pointer-events-auto">
              <button
                onClick={() => setSelectedSpec(FOOTBALL_SPECS[2])}
                className="group relative flex items-center justify-center w-6 h-6 focus:outline-none"
              >
                <span className={`absolute inline-flex h-full w-full rounded-full bg-brand-teal/40 opacity-75 ${selectedSpec.id === 'panels' ? 'animate-ping' : 'animate-pulse'}`} />
                <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border border-white transition-all duration-300 ${selectedSpec.id === 'panels' ? 'bg-brand-teal scale-125' : 'bg-black group-hover:bg-brand-teal'}`} />
                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 text-[10px] font-mono text-brand-teal px-2 py-0.5 rounded border border-neutral-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  32 Panels
                </span>
              </button>
            </div>

            {/* Hotspot 4: Pressure/Aerodynamics (near bottom-center-left) */}
            <div className="absolute bottom-[22%] left-[40%] pointer-events-auto">
              <button
                onClick={() => setSelectedSpec(FOOTBALL_SPECS[3])}
                className="group relative flex items-center justify-center w-6 h-6 focus:outline-none"
              >
                <span className={`absolute inline-flex h-full w-full rounded-full bg-brand-teal/40 opacity-75 ${selectedSpec.id === 'pressure' ? 'animate-ping' : 'animate-pulse'}`} />
                <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border border-white transition-all duration-300 ${selectedSpec.id === 'pressure' ? 'bg-brand-teal scale-125' : 'bg-black group-hover:bg-brand-teal'}`} />
                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 text-[10px] font-mono text-brand-teal px-2 py-0.5 rounded border border-neutral-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Air Pressure
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Display Indicator in bottom */}
        <div className="mt-8 text-center" id="rotating-text-hint">
          <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
            Click pulsing nodes on the sphere to dissect physics
          </p>
        </div>
      </div>
    </div>
  );
}
