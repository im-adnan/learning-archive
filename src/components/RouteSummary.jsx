import React from 'react';
import { Navigation, Clock, Compass } from 'lucide-react';

export default function RouteSummary({ quote }) {
  if (!quote) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 mb-8">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <Navigation className="w-5 h-5" />
        </div>
        <div>
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Selected Corridor</div>
          <div className="text-base font-bold text-white flex items-center gap-2">
            <span>{quote.origin.city} ({quote.origin.iata})</span>
            <span className="text-amber-400">➔</span>
            <span>{quote.destination.city} ({quote.destination.iata})</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-normal">
              {quote.tripType === 'roundtrip' ? 'Round-Trip' : 'One-Way'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div>
          <div className="text-xs text-slate-400">Direct Distance</div>
          <div className="text-sm font-semibold text-white font-mono flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-slate-500" />
            <span>{quote.directDistanceNM.toLocaleString()} NM</span>
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-400">Est. Flight Time</div>
          <div className="text-sm font-semibold text-amber-300 font-mono flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{quote.singleLegBlockTime}</span>
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-400">Total Block Hours</div>
          <div className="text-sm font-semibold text-white font-mono">{quote.totalBlockHours} hrs</div>
        </div>
      </div>
    </div>
  );
}
