import React from 'react';
import { EMPTY_LEG_CORRIDORS } from '../data/emptyLegs.js';
import { formatCurrency } from '../utils/calculator.js';
import { Bell, ArrowRight, Activity } from 'lucide-react';

export default function EmptyLegsSection({ currency, onClaimEmptyLeg, onOpenAlertModal }) {
  const isUSD = currency === 'USD';

  return (
    <section id="empty-legs" className="py-24 bg-slate-950/60 border-t border-slate-900 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-emerald-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>Operator Repositioning Corridors</span>
            </span>
            <h2 className="text-3xl font-black text-white mt-1">Empty-Leg Availability Watch</h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              When charter aircraft fly empty to their next mission base, operators discount seats by 50% to 65%. 
              Explore active high-frequency corridors below and request immediate tail clearance for your travel window.
            </p>
          </div>
          <button
            onClick={onOpenAlertModal}
            className="btn-outline-gold px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 self-start md:self-auto"
          >
            <Bell className="w-4 h-4 text-amber-400" />
            <span>Set Corridor Alert</span>
          </button>
        </div>

        {/* Corridor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EMPTY_LEG_CORRIDORS.map(corridor => {
            const normalPrice = isUSD ? corridor.normalPriceUSD : corridor.normalPriceINR;
            const dealPrice = isUSD ? corridor.emptyLegEstimateUSD : corridor.emptyLegEstimateINR;

            return (
              <div
                key={corridor.id}
                className="glass-panel rounded-2xl p-5 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="pulse-badge inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      <span>SAVE UP TO {corridor.discountPercent}%</span>
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">{corridor.corridorStatus}</span>
                  </div>

                  {/* Route Visual */}
                  <div className="flex items-center justify-between my-3">
                    <div>
                      <div className="text-2xl font-black text-white font-mono">{corridor.fromIata}</div>
                      <div className="text-xs text-slate-300 font-medium">{corridor.fromCity}</div>
                    </div>
                    <div className="flex flex-col items-center px-4">
                      <span className="text-[9px] text-amber-400 uppercase tracking-widest font-mono">NON-STOP</span>
                      <div className="w-16 h-[2px] bg-amber-500/40 relative my-1">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-amber-400 rotate-45"></div>
                      </div>
                      <span className="text-[9px] text-slate-500">{corridor.frequency}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-white font-mono">{corridor.toIata}</div>
                      <div className="text-xs text-slate-300 font-medium">{corridor.toCity}</div>
                    </div>
                  </div>

                  {/* Details Card */}
                  <div className="py-2.5 px-3 rounded-xl bg-slate-900/60 border border-slate-800/80 my-3 text-xs">
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span className="text-slate-400">Aircraft Class:</span>
                      <span className="font-semibold text-white">{corridor.aircraftClass.split('(')[0]}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span className="text-slate-400">Typical Seating:</span>
                      <span>Up to {corridor.paxMax} Passengers</span>
                    </div>
                  </div>
                </div>

                <div className="mt-2 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-xs line-through text-slate-500">
                      {formatCurrency(normalPrice, currency)}
                    </div>
                    <div className="text-xl font-black text-gold-gradient font-mono">
                      {formatCurrency(dealPrice, currency)}
                    </div>
                  </div>
                  <button
                    onClick={() => onClaimEmptyLeg(corridor, dealPrice)}
                    className="btn-gold px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <span>Check Tail Dates</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
