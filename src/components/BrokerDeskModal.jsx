import React, { useState } from 'react';
import { X, Download, MessageSquare, Copy, Check, ShieldCheck } from 'lucide-react';
import { updateLead, exportLeadsToCSV, createWhatsAppDispatchLink, createAnonymousOperatorRFQ } from '../utils/leads.js';

export default function BrokerDeskModal({
  isOpen,
  onClose,
  leads,
  onRefreshLeads,
  brokerPhone,
  setBrokerPhone
}) {
  if (!isOpen) return null;

  const [copiedLeadId, setCopiedLeadId] = useState(null);

  const handleStatusChange = (id, newStatus) => {
    updateLead(id, { status: newStatus });
    onRefreshLeads();
  };

  const handleExportCSV = () => {
    const csv = exportLeadsToCSV();
    if (!csv) {
      alert('No leads recorded yet.');
      return;
    }
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `flyhigh_charter_leads_${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
  };

  const handleDispatchWhatsApp = lead => {
    const waUrl = createWhatsAppDispatchLink(lead, brokerPhone);
    window.open(waUrl, '_blank');
  };

  const handleCopyOperatorRFQ = lead => {
    const text = createAnonymousOperatorRFQ(lead);
    navigator.clipboard.writeText(text);
    setCopiedLeadId(lead.id);
    setTimeout(() => setCopiedLeadId(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="glass-panel-gold max-w-5xl w-full p-6 sm:p-8 rounded-2xl relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
              <h3 className="text-xl font-black text-white">Broker Leads CRM & Dispatch Desk</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Review pre-screened leads, manage operator availability, and copy anonymous operator broadcasts.
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Controls */}
        <div className="py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400">Target Broker WhatsApp:</label>
            <input
              type="text"
              value={brokerPhone}
              onChange={e => setBrokerPhone(e.target.value.trim())}
              className="bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-xs text-white font-mono w-40 focus:outline-none focus:border-amber-500"
              placeholder="919876543210"
            />
          </div>
          <button
            onClick={handleExportCSV}
            className="btn-outline-gold px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export All Leads (CSV)</span>
          </button>
        </div>

        {/* Leads Table */}
        <div className="flex-1 overflow-y-auto mt-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-semibold bg-slate-900/60 sticky top-0">
                <th className="p-3">Ref ID</th>
                <th className="p-3">Client (Private)</th>
                <th className="p-3">Route & Jet</th>
                <th className="p-3">Est. Value</th>
                <th className="p-3">Vetting Status</th>
                <th className="p-3">Deal State</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-500 text-sm">
                    No flight inquiries captured yet. Try submitting a verified quote request to test the workflow!
                  </td>
                </tr>
              ) : (
                leads.map(l => {
                  const originText = l.origin ? `${l.origin.city} (${l.origin.iata})` : l.fromCity;
                  const destText = l.destination ? `${l.destination.city} (${l.destination.iata})` : l.toCity;
                  const isCopied = copiedLeadId === l.id;

                  return (
                    <tr key={l.id} className="border-b border-slate-800 text-xs hover:bg-slate-900/40 transition">
                      <td className="p-3 font-mono text-amber-400 font-bold">{l.id}</td>
                      <td className="p-3 font-medium text-white">
                        {l.clientName}
                        {l.clientOrg && <span className="block text-[11px] text-slate-400">{l.clientOrg}</span>}
                        <span className="text-slate-500 font-mono text-[10px]">{l.clientPhone}</span>
                      </td>
                      <td className="p-3 text-slate-300">
                        {originText} ➔ {destText}
                        <br />
                        <span className="text-slate-500 text-[11px]">
                          {l.aircraftName || l.aircraft?.name || 'Any'} • {l.departureWindow || 'Flexible'}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-white font-semibold">
                        {l.formattedPrice || '$' + l.estimatedTotal}
                      </td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Budget Verified</span>
                        </span>
                      </td>
                      <td className="p-3">
                        <select
                          value={l.status}
                          onChange={e => handleStatusChange(l.id, e.target.value)}
                          className="bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs focus:outline-none"
                        >
                          <option value="New Inquiry">New Inquiry</option>
                          <option value="Sent to Operator">Sent to Operator</option>
                          <option value="Quoted">Quoted</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Archived">Archived</option>
                        </select>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* 1-Click Anonymous Operator RFQ Copy Button */}
                          <button
                            onClick={() => handleCopyOperatorRFQ(l)}
                            title="Copy Anonymous Operator RFQ to Clipboard (Client identity hidden)"
                            className={`px-2.5 py-1 rounded text-xs font-medium border transition flex items-center gap-1 ${
                              isCopied
                                ? 'bg-emerald-500/30 text-emerald-300 border-emerald-400'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-400 hover:text-amber-300'
                            }`}
                          >
                            {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            <span>{isCopied ? 'Copied RFQ!' : 'Copy Operator RFQ'}</span>
                          </button>

                          {/* Client WhatsApp Button */}
                          <button
                            onClick={() => handleDispatchWhatsApp(l)}
                            title="Open Client WhatsApp Dossier"
                            className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
                          >
                            <MessageSquare className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
