import React from 'react';
import { AIRCRAFT_CATEGORIES } from '../data/aircraft.js';
import { Plane } from 'lucide-react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80';

export default function FleetExplorer() {
  return (
    <section id="fleet" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-wider font-semibold text-amber-400">
          Certified Business Aviation Fleet
        </span>
        <h2 className="text-3xl font-black text-white mt-2">Executive Aircraft Specifications</h2>
        <p className="text-sm text-slate-400 mt-2">
          Real manufacturer specifications, true cruising airspeeds (TAS), and certified runway operational limits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AIRCRAFT_CATEGORIES.map(ac => (
          <div
            key={ac.id}
            className="glass-panel rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between"
          >
            <div className="h-48 overflow-hidden relative bg-slate-900">
              <img
                src={ac.image}
                alt={ac.name}
                loading="lazy"
                onError={e => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="w-full h-full object-cover transition duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-900/90 text-amber-300 backdrop-blur-md border border-amber-500/20">
                {ac.name}
              </span>
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950/80 text-slate-300 border border-white/10">
                {ac.manufacturer}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-base font-bold text-white mb-1">{ac.typicalModels}</h4>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">{ac.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs py-3 border-t border-slate-800 font-mono">
                <div className="text-slate-400">Max Range: <span className="text-white font-semibold">{ac.rangeNM.toLocaleString()} NM</span></div>
                <div className="text-slate-400">Max Pax: <span className="text-white font-semibold">{ac.pax} Guests</span></div>
                <div className="text-slate-400">Cruise Speed: <span className="text-white font-semibold">{ac.speedKnots} kts</span></div>
                <div className="text-slate-400">Min Runway: <span className="text-white font-semibold">{ac.minRunwayFt.toLocaleString()} ft</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
