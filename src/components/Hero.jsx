import React from 'react';

export default function Hero() {
  return (
    <section className="relative pt-12 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
      {/* Ambient Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent pointer-events-none blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-amber-500/30 text-amber-300 text-xs font-medium mb-4">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
          <span>Open Aviation Data • Zero Broker Markups</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
          Private Jet Charter.<br />
          <span className="text-gold-gradient">Direct-to-Operator Pricing.</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
          Calculate instant block-hour estimates across 7 aircraft classes, explore discounted empty-leg repositioning flights, and connect with certified operators.
        </p>
      </div>
    </section>
  );
}
