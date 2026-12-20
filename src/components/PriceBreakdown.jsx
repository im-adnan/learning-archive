import React from 'react';
import { formatCurrency } from '../utils/calculator.js';
import { CheckCircle2, Zap, MessageSquare } from 'lucide-react';

export default function PriceBreakdown({
  quote,
  currency,
  onRequestQuote,
  onQuickWhatsApp
}) {
  if (!quote) return null;

  const b = quote.breakdown;
  const isUSD = currency === 'USD';
  const hourlyRate = isUSD ? quote.aircraft.hourlyRateUSD : quote.aircraft.hourlyRateINR;

  return (
    <div className="glass-panel-gold p-6 rounded-2xl mb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-amber-400">Direct Operator Estimate</span>
          <h3 className="text-2xl font-bold text-white mt-1">
            {quote.aircraft.name} ({quote.tripType === 'roundtrip' ? 'Round-Trip' : 'One-Way'})
          </h3>
          <p className="text-xs text-slate-400">
            Based on {quote.totalBlockHours} billable block hours @ {formatCurrency(hourlyRate, currency)}/hr
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black text-gold-gradient font-mono">
            {formatCurrency(b.estimatedTotal, currency)}
          </div>
          <div className="text-xs text-emerald-400 mt-1 flex items-center md:justify-end gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Operator direct pricing guarantee</span>
          </div>
        </div>
      </div>

      {/* Itemized Table */}
      <div className="py-4 space-y-2.5 text-sm">
        <div className="flex justify-between text-slate-300">
          <span>Base Aircraft Charter ({quote.totalBlockHours} block hrs)</span>
          <span className="font-mono text-white">{formatCurrency(b.baseFlightCost, currency)}</span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>Estimated Jet-A Fuel Surcharge (~12%)</span>
          <span className="font-mono text-white">{formatCurrency(b.fuelSurcharge, currency)}</span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>FBO Handling, VIP Ramp & Landing Fees</span>
          <span className="font-mono text-white">{formatCurrency(b.landingAndFBOFees, currency)}</span>
        </div>
        {b.fuelStopFee > 0 && (
          <div className="flex justify-between text-amber-300">
            <span>Technical Fuel Stop Allowance ({quote.technicalStops} stop)</span>
            <span className="font-mono">{formatCurrency(b.fuelStopFee, currency)}</span>
          </div>
        )}
        <div className="flex justify-between text-slate-300">
          <span>Statutory Aviation Fees & Handling Taxes (~6%)</span>
          <span className="font-mono text-white">{formatCurrency(b.estimatedTaxes, currency)}</span>
        </div>
      </div>

      {/* Zero-Capital Broker Commission Highlight */}
      <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-amber-400 font-bold text-xs uppercase tracking-wider">Broker Affiliate Model:</span>
          <span className="text-xs text-slate-300">Estimated 4% commission payable on flight closing</span>
        </div>
        <span className="text-sm font-bold text-amber-400 font-mono">
          +{formatCurrency(b.estimatedBrokerCommission, currency)}
        </span>
      </div>

      {/* Call to Actions */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button
          onClick={onRequestQuote}
          className="btn-gold flex-1 py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-base"
        >
          <Zap className="w-5 h-5 fill-current" />
          <span>Request VIP Flight Quote & Lock Price</span>
        </button>

        <button
          onClick={onQuickWhatsApp}
          className="btn-outline-gold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 text-sm"
        >
          <MessageSquare className="w-5 h-5 text-emerald-400" />
          <span>Instant WhatsApp RFQ</span>
        </button>
      </div>
    </div>
  );
}
