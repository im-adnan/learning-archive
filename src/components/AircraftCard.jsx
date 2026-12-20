import React from 'react';
import { formatCurrency } from '../utils/calculator.js';
import { AlertTriangle, Users, Gauge, Compass, Calculator } from 'lucide-react';

export default function AircraftCard({
  category,
  quote,
  currency,
  passengers,
  isSelected,
  onSelect
}) {
  const isPaxOverCapacity = passengers > category.pax;
  const needsFuelStop = quote?.requiresFuelStop;
  const estimatedPrice = quote?.breakdown?.estimatedTotal || 0;
  const isUSD = currency === 'USD';
  const hourlyRate = isUSD ? category.hourlyRateUSD : category.hourlyRateINR;

  return (
    <div
      onClick={onSelect}
      className={`glass-panel rounded-xl p-5 relative overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 ${
        isSelected ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_20px_rgba(212,175,55,0.2)]' : 'border-white/10'
      }`}
    >
      {isSelected && (
        <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-bl-lg">
          Selected Category
        </div>
      )}

      <div>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h4 className="text-lg font-bold text-white">{category.name}</h4>
            <p className="text-xs text-slate-400">{category.typicalModels.split(',')[0]} or similar</p>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="my-3 grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center">
          <div>
            <div className="text-[10px] text-slate-400 uppercase flex items-center justify-center gap-1">
              <Users className="w-3 h-3" />
              <span>Capacity</span>
            </div>
            <div className={`text-xs font-bold ${isPaxOverCapacity ? 'text-red-400' : 'text-slate-200'}`}>
              {category.pax} Pax
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase flex items-center justify-center gap-1">
              <Gauge className="w-3 h-3" />
              <span>Speed</span>
            </div>
            <div className="text-xs font-bold text-slate-200">{category.speedKnots} kts</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase flex items-center justify-center gap-1">
              <Compass className="w-3 h-3" />
              <span>Range</span>
            </div>
            <div className="text-xs font-bold text-slate-200">{category.rangeNM.toLocaleString()} NM</div>
          </div>
        </div>

        {/* Transparent Flight Physics Formula */}
        <div className="my-2 p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-slate-300">
          <div className="flex justify-between text-slate-400">
            <span>Charter Rate:</span>
            <span className="text-amber-400 font-semibold">{formatCurrency(hourlyRate, currency)}/hr</span>
          </div>
          <div className="flex justify-between text-slate-400 mt-0.5">
            <span>Billable Block Time:</span>
            <span className="text-white">{quote?.totalBlockHours || 1.0} hrs</span>
          </div>
        </div>

        {/* Fuel Stop Warning & Explanation */}
        {needsFuelStop && (
          <div className="mb-2 p-2 rounded bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300">
            <div className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Fuel Stop Required ({quote.technicalStops} stop)</span>
            </div>
            <p className="text-[10px] text-amber-400/80 mt-1 leading-tight">
              Route exceeds max range of {category.rangeNM} NM. Includes tech landing & refuel cycle fees.
            </p>
          </div>
        )}

        {isPaxOverCapacity && (
          <div className="mb-2 p-1.5 rounded bg-red-500/10 border border-red-500/20 text-[11px] text-red-300">
            Exceeds max {category.pax} passengers
          </div>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-end justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400">Calculated Charter</div>
          <div className="text-xl font-extrabold text-gold-gradient font-mono">
            {formatCurrency(estimatedPrice, currency)}
          </div>
        </div>
        <button
          type="button"
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            isSelected ? 'bg-amber-500 text-slate-950 font-bold' : 'btn-outline-gold'
          }`}
        >
          {isSelected ? 'Active' : 'Select'}
        </button>
      </div>
    </div>
  );
}
