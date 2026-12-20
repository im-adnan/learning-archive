import React, { useState } from 'react';
import { X, Bell } from 'lucide-react';

export default function EmptyLegAlertModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [route, setRoute] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="glass-panel max-w-md w-full p-6 sm:p-8 rounded-2xl relative border border-slate-800">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
        >
          <X className="w-6 h-6" />
        </button>

        <span className="text-xs uppercase tracking-wider font-semibold text-amber-400 flex items-center gap-1.5">
          <Bell className="w-3.5 h-3.5" />
          <span>Never Miss a Repositioning Deal</span>
        </span>
        <h3 className="text-xl font-black text-white mt-1">Subscribe to Empty-Leg Alerts</h3>
        <p className="text-xs text-slate-400 mt-2">
          Receive instant notifications when private jets reposition along your preferred corridors.
        </p>

        {subscribed ? (
          <div className="my-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm text-center">
            ✓ Flight alert registered! You will receive notification as soon as aircraft reposition on this route.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 mt-5">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Preferred Route Corridor
              </label>
              <input
                type="text"
                required
                value={route}
                onChange={e => setRoute(e.target.value)}
                placeholder="e.g. Dubai to Delhi, or London to Nice"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                WhatsApp or Mobile
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="vip@client.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="btn-gold w-full py-3 rounded-xl text-sm font-bold mt-2"
            >
              Activate Flight Alerts
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
