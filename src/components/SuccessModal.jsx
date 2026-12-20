import React from 'react';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';
import { createWhatsAppDispatchLink } from '../utils/leads.js';

export default function SuccessModal({ isOpen, onClose, lead, brokerPhone }) {
  if (!isOpen || !lead) return null;

  const handleOpenWhatsApp = () => {
    const waUrl = createWhatsAppDispatchLink(lead, brokerPhone);
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="glass-panel max-w-md w-full p-6 sm:p-8 rounded-2xl relative text-center border border-amber-500/40">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center mb-4 border border-emerald-500/40">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <span className="text-xs uppercase tracking-wider font-semibold text-amber-400">Request Confirmed</span>
        <h3 className="text-2xl font-black text-white mt-1">Flight Inquiry Dispatched</h3>
        <p className="text-xs text-slate-400 mt-2">
          Your inquiry reference ID is{' '}
          <span className="font-mono text-amber-300 font-bold">{lead.id}</span>.
        </p>

        <div className="my-6 p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-left text-slate-300">
          To lock in slot confirmation and tail assignment immediately, connect directly with the operations coordinator via WhatsApp.
        </div>

        <div className="space-y-3">
          <button
            onClick={handleOpenWhatsApp}
            className="btn-gold w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Open WhatsApp Flight Dispatch</span>
          </button>
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl border border-slate-700 text-xs text-slate-300 hover:text-white transition"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}
