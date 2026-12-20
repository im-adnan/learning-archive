import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#070a0f] border-t border-slate-900 py-12 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-white font-bold tracking-wider">FLYHIGH AVIATION</span>
            <span className="text-amber-400">•</span>
            <span>Zero-Capital Tech Platform</span>
          </div>
          <p className="max-w-lg">
            FlyHigh acts solely as a technology provider and flight quotation coordinator. Flights are operated by licensed, certified Part 135 / DGCA Non-Scheduled Operators (NSOP) holding full operational control.
          </p>
        </div>
        <div className="flex items-center gap-6 text-slate-400">
          <a href="#estimator" className="hover:text-amber-400 transition">Estimator</a>
          <a href="#empty-legs" className="hover:text-amber-400 transition">Empty Legs</a>
          <a href="#fleet" className="hover:text-amber-400 transition">Fleet</a>
          <a href="#partnership" className="hover:text-amber-400 transition">Broker Program</a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-900/80 text-center text-slate-600">
        &copy; 2026 FlyHigh Private Aviation. Built with Vite, React, and Open Aviation Datasets.
      </div>
    </footer>
  );
}
