import React, { useState, useEffect } from 'react';
import { X, CheckCircle, ArrowRight, ShieldCheck, AlertCircle, ArrowLeft, Send } from 'lucide-react';

export default function InquiryModal({ isOpen, onClose, context, onSubmit }) {
  if (!isOpen || !context) return null;

  const [step, setStep] = useState(1); // 1: Budget Gate, 2: Flight Specs, 3: Client Details
  const [budgetApproved, setBudgetApproved] = useState(null);
  const [tripPurpose, setTripPurpose] = useState('Corporate Executive');
  const [departureWindow, setDepartureWindow] = useState('Morning (06:00 - 12:00)');
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Reset steps on modal open
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setBudgetApproved(null);
    }
  }, [isOpen]);

  const originText = context.origin ? `${context.origin.city} (${context.origin.iata})` : context.fromCity;
  const destText = context.destination ? `${context.destination.city} (${context.destination.iata})` : context.toCity;

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert('Please provide your name and WhatsApp contact number.');
      return;
    }

    onSubmit({
      ...context,
      budgetVerified: true,
      tripPurpose,
      departureWindow,
      clientName: name,
      clientOrg: org,
      clientPhone: phone,
      clientEmail: email,
      conciergeNotes: notes
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="glass-panel-gold max-w-lg w-full p-6 sm:p-8 rounded-2xl relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Wizard Progress Indicator */}
        <div className="flex items-center gap-2 mb-4">
          <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-amber-400' : 'bg-slate-800'}`}></div>
          <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-amber-400' : 'bg-slate-800'}`}></div>
          <div className={`h-1.5 flex-1 rounded-full ${step >= 3 ? 'bg-amber-400' : 'bg-slate-800'}`}></div>
        </div>

        {/* Corridor Banner */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
              Step {step} of 3 • VIP Pre-Screening
            </span>
            <h3 className="text-xl font-black text-white mt-0.5">
              {originText} ➔ {destText}
            </h3>
          </div>
          <span className="text-sm font-bold text-amber-400 font-mono bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
            {context.formattedPrice}
          </span>
        </div>

        {/* ================= STEP 1: BUDGET VERIFICATION GATE ================= */}
        {step === 1 && (
          <div>
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 mb-5">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-sm mb-1">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>Charter Budget Acknowledgment</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                This quotation represents an entire private executive aircraft hire (<span className="text-white font-semibold">{context.aircraftName || context.aircraft?.name}</span>), including certified flight crew, VIP FBO terminal access, fuel, and landing fees.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 mb-6 text-center">
              <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Direct-to-Operator Charter Rate</div>
              <div className="text-3xl font-black text-gold-gradient font-mono">
                {context.formattedPrice}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Estimated for {context.passengers || context.passengerCount} passengers on {context.departureDate}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Does your travel budget accommodate this price range?
              </label>

              <button
                type="button"
                onClick={() => {
                  setBudgetApproved(true);
                  setStep(2);
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-sm flex items-center justify-between hover:from-amber-400 hover:to-amber-500 transition shadow-lg shadow-amber-500/20"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 fill-slate-950 text-amber-400" />
                  <span>Yes, Budget is Approved</span>
                </div>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setBudgetApproved(false)}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs flex items-center justify-center gap-1.5 transition"
              >
                <span>No, I am exploring commercial / budget options</span>
              </button>
            </div>

            {/* If user clicks No (Troll / Dreamer filtered out) */}
            {budgetApproved === false && (
              <div className="mt-5 p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 text-center animate-fade-in">
                <AlertCircle className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                <p className="font-semibold text-white">Private Aviation Notice</p>
                <p className="mt-1 text-slate-400 leading-relaxed">
                  Private charter aircraft are billed as complete aircraft units. For commercial airline alternatives or heavily discounted empty legs, please explore commercial booking engines or subscribe to our Corridor Alert.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-3 px-4 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 hover:text-white"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 2: FLIGHT MISSION & DEPARTURE WINDOW ================= */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Primary Flight Purpose
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['Corporate Executive', 'Luxury Holiday / Leisure', 'Destination Wedding / Event', 'Urgent / Medical'].map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setTripPurpose(p)}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      tripPurpose === p
                        ? 'border-amber-400 bg-amber-500/10 text-white font-semibold'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Preferred Departure Window
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  'Morning (06:00 - 12:00)',
                  'Afternoon (12:00 - 18:00)',
                  'Evening / Night (18:00 - 00:00)',
                  'Flexible / Dispatch Discretion'
                ].map(w => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setDepartureWindow(w)}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      departureWindow === w
                        ? 'border-amber-400 bg-amber-500/10 text-white font-semibold'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-4 rounded-xl border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="btn-gold flex-1 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <span>Continue to Client Verification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: VERIFIED CLIENT CONTACT ================= */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Full Name / Passenger Lead *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Lord Sterling / Sarah Jenkins"
                className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Company, Organization, or Family Office
              </label>
              <input
                type="text"
                value={org}
                onChange={e => setOrg(e.target.value)}
                placeholder="e.g. Sovereign Capital / Private Office"
                className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                WhatsApp or Direct Phone *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+91 98765 43210 or +971 50 123 4567"
                className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="vip@privateoffice.com"
                className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Concierge & Special Requests
              </label>
              <textarea
                rows="2"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Limousine tarmac pickup, champagne catering, pet aboard, medical assistance..."
                className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
              ></textarea>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="py-3 px-4 rounded-xl border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="btn-gold flex-1 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
              >
                <span>Submit Verified RFQ</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
