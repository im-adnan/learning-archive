import React from 'react';
import { Plane, Compass, Wind } from 'lucide-react';

export default function FlightPathVisualizer({ quote }) {
  if (!quote) return null;

  const origin = quote.origin;
  const dest = quote.destination;
  const aircraft = quote.aircraft;

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800/80 mb-8 relative overflow-hidden">
      {/* Visualizer Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
          <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold font-mono">
            Aviation Telemetry & Radar Corridor
          </span>
        </div>
        <div className="text-xs text-slate-400 font-mono flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>ALT: FL410 (41,000 FT)</span>
          </span>
          <span className="flex items-center gap-1">
            <Wind className="w-3.5 h-3.5 text-amber-400" />
            <span>TAS: {aircraft.speedKnots} KTS</span>
          </span>
        </div>
      </div>

      {/* SVG Flight Arc Container */}
      <div className="relative w-full h-32 bg-slate-950/70 rounded-xl border border-slate-900 flex items-center justify-between px-8 sm:px-16 overflow-hidden">
        {/* Radar grid backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>

        {/* Origin Pin */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-9 h-9 rounded-full bg-slate-900 border-2 border-amber-400 flex items-center justify-center text-amber-300 font-mono font-bold text-xs shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            {origin.iata}
          </div>
          <span className="text-xs font-bold text-white mt-1.5">{origin.city}</span>
          <span className="text-[10px] text-slate-400 font-mono">{origin.country}</span>
        </div>

        {/* Flight Arc Graphics */}
        <div className="flex-1 h-full relative mx-4">
          <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 400 120">
            <defs>
              <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d4af37" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#d4af37" stopOpacity="1" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Great Circle Curved Arc */}
            <path
              d="M 10 90 Q 200 -20 390 90"
              fill="none"
              stroke="url(#arcGradient)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />

            {/* Glowing Midpoint Jet Marker */}
            <circle cx="200" cy="35" r="4" fill="#fce8a2" className="animate-pulse" />
          </svg>

          {/* Animated Center Airplane */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-4 flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300 shadow-lg shadow-amber-500/30">
              <Plane className="w-4 h-4 rotate-45 fill-current" />
            </div>
            <span className="text-[10px] font-mono text-amber-300 mt-1 font-semibold whitespace-nowrap">
              {quote.singleLegBlockTime} • {quote.directDistanceNM.toLocaleString()} NM
            </span>
          </div>
        </div>

        {/* Destination Pin */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-9 h-9 rounded-full bg-slate-900 border-2 border-emerald-400 flex items-center justify-center text-emerald-300 font-mono font-bold text-xs shadow-[0_0_15px_rgba(16,185,129,0.4)]">
            {dest.iata}
          </div>
          <span className="text-xs font-bold text-white mt-1.5">{dest.city}</span>
          <span className="text-[10px] text-slate-400 font-mono">{dest.country}</span>
        </div>
      </div>
    </div>
  );
}
