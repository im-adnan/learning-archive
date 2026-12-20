import React from 'react';
import { Plane, ClipboardList } from 'lucide-react';

export default function Navbar({ currency, setCurrency, leadsCount, onOpenBrokerDesk }) {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0d14]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
            <Plane className="w-6 h-6 fill-current" />
          </div>
          <div>
            <span className="text-xl font-black tracking-widest text-white uppercase">FlyHigh</span>
            <span className="block text-[9px] tracking-[0.25em] text-amber-400 uppercase font-semibold">Private Aviation</span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#estimator" className="hover:text-amber-400 transition">Instant Estimator</a>
          <a href="#empty-legs" className="hover:text-amber-400 transition flex items-center gap-1.5">
            <span>Empty Legs</span>
            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">Deals</span>
          </a>
          <a href="#fleet" className="hover:text-amber-400 transition">Fleet Guide</a>
          <a href="#partnership" className="hover:text-amber-400 transition">Operator Network</a>
        </nav>

        {/* Right Controls: Currency Toggle & Broker Leads Desk */}
        <div className="flex items-center gap-3">
          {/* Currency Toggle */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
            <button
              onClick={() => setCurrency('USD')}
              className={`px-2.5 py-1 rounded transition ${currency === 'USD' ? 'bg-gold-500 text-slate-950 font-bold' : 'text-slate-300 hover:text-white'}`}
            >
              USD ($)
            </button>
            <button
              onClick={() => setCurrency('INR')}
              className={`px-2.5 py-1 rounded transition ${currency === 'INR' ? 'bg-gold-500 text-slate-950 font-bold' : 'text-slate-300 hover:text-white'}`}
            >
              INR (₹)
            </button>
          </div>

          {/* Broker Desk Trigger */}
          <button
            onClick={onOpenBrokerDesk}
            className="btn-outline-gold px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 relative"
          >
            <ClipboardList className="w-4 h-4" />
            <span className="hidden sm:inline">Broker Desk</span>
            {leadsCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center">
                {leadsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
