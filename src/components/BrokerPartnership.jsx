import React from 'react';
import { DollarSign, Send, RefreshCw } from 'lucide-react';

export default function BrokerPartnership() {
  return (
    <section id="partnership" className="py-16 bg-slate-900/40 border-y border-slate-800/80 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Are You a Certified Operator or Charter Broker?
        </h2>
        <p className="text-sm text-slate-300 mt-3 max-w-2xl mx-auto">
          FlyHigh generates verified, high-intent flight inquiries from corporate leaders and VIPs. Partner with us to receive qualified passenger leads directly to your operations desk on a commission-on-close basis.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2">
              <DollarSign className="w-4 h-4" />
            </div>
            <div className="text-amber-400 font-bold text-base mb-1">1. Zero Fixed Cost</div>
            <p className="text-xs text-slate-400">
              No monthly SaaS fees or listing costs. You only pay standard broker commission when a flight is confirmed.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2">
              <Send className="w-4 h-4" />
            </div>
            <div className="text-amber-400 font-bold text-base mb-1">2. Direct Dispatch</div>
            <p className="text-xs text-slate-400">
              Receive client flight itineraries directly via WhatsApp or webhook to lock in slots and tail availability fast.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div className="text-amber-400 font-bold text-base mb-1">3. Empty-Leg Fill</div>
            <p className="text-xs text-slate-400">
              Monetize repositioning flights that would otherwise fly empty by broadcasting them to our traveler network.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
