/**
 * FlyHigh Lead Management & Broker Dispatch System for React
 */

const LEADS_STORAGE_KEY = 'flyhigh_charter_leads';
export const DEFAULT_BROKER_WHATSAPP = '919876543210';

export function generateReferenceId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'FH-';
  for (let i = 0; i < 5; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ref;
}

export function getAllLeads() {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to read leads:', err);
    return [];
  }
}

export function saveLead(leadData) {
  const leads = getAllLeads();
  const newLead = {
    id: generateReferenceId(),
    timestamp: new Date().toISOString(),
    status: 'New Inquiry',
    ...leadData
  };

  leads.unshift(newLead);
  localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
  return newLead;
}

export function updateLead(id, updates) {
  const leads = getAllLeads();
  const index = leads.findIndex(l => l.id === id);
  if (index !== -1) {
    leads[index] = { ...leads[index], ...updates };
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    return leads[index];
  }
  return null;
}

export function createWhatsAppDispatchLink(lead, brokerPhone = DEFAULT_BROKER_WHATSAPP) {
  const isEmptyLeg = lead.isCuratedEmptyLeg;
  const headline = isEmptyLeg
    ? `⚡ *FLYHIGH EMPTY-LEG VIP REQUEST* [${lead.id}]`
    : `✈️ *VERIFIED VIP CHARTER RFQ* [${lead.id}]`;

  const originText = lead.origin ? `${lead.origin.city} (${lead.origin.iata})` : lead.fromCity;
  const destText = lead.destination ? `${lead.destination.city} (${lead.destination.iata})` : lead.toCity;

  const textLines = [
    headline,
    `*Status:* ✅ BUDGET VERIFIED (${lead.formattedPrice || '$' + (lead.estimatedTotal || 'TBD')})`,
    ``,
    `*Route:* ${originText} ➔ ${destText}`,
    `*Aircraft:* ${lead.aircraftName || lead.aircraft?.name || 'Client Flexible'}`,
    `*Target Date:* ${lead.departureDate || 'As soon as possible'} ${lead.departureWindow ? `(${lead.departureWindow})` : ''}`,
    lead.returnDate ? `*Return Date:* ${lead.returnDate}` : null,
    `*Passengers:* ${lead.passengers || lead.passengerCount || 2} Guests`,
    `*Trip Purpose:* ${lead.tripPurpose || 'Corporate Executive'}`,
    ``,
    `*Client Details:*`,
    `• Name: ${lead.clientName || 'VIP Guest'}`,
    lead.clientOrg ? `• Organization: ${lead.clientOrg}` : null,
    `• Contact: ${lead.clientPhone || 'Not provided'}`,
    lead.clientEmail ? `• Email: ${lead.clientEmail}` : null,
    lead.conciergeNotes ? `• Concierge Notes: ${lead.conciergeNotes}` : null,
    ``,
    `_Pre-Screened & Budget Verified via FlyHigh Aviation Engine_`
  ].filter(line => line !== null);

  const encodedMessage = encodeURIComponent(textLines.join('\n'));
  return `https://wa.me/${brokerPhone.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
}

/**
 * Creates an anonymous, professional broadcast RFQ to send to operator dispatch desks.
 * Strips all client personal info to protect confidentiality and broker relationship.
 */
export function createAnonymousOperatorRFQ(lead) {
  const originText = lead.origin ? `${lead.origin.city} (${lead.origin.iata})` : lead.fromCity;
  const destText = lead.destination ? `${lead.destination.city} (${lead.destination.iata})` : lead.toCity;

  return [
    `✈️ *CHARTER AVAILABILITY & NET QUOTE REQUEST* [Ref: ${lead.id}]`,
    `• *Corridor:* ${originText} ➔ ${destText}`,
    `• *Target Date:* ${lead.departureDate || 'Immediate'} ${lead.departureWindow ? `(${lead.departureWindow})` : ''}`,
    lead.returnDate ? `• *Return Date:* ${lead.returnDate}` : null,
    `• *Passengers:* ${lead.passengers || lead.passengerCount || 2} Pax`,
    `• *Target Class:* ${lead.aircraftName || lead.aircraft?.name || 'Flexible'}`,
    `• *Client Status:* ✅ Budget Verified & Acknowledged (${lead.formattedPrice || '$' + (lead.estimatedTotal || '')})`,
    `• *Mission:* ${lead.tripPurpose || 'Executive Transport'}`,
    ``,
    `Please reply with available tail number, base location, and net operator rate.`,
    `_Dispatched via FlyHigh Aviation Broker Desk_`
  ].filter(line => line !== null).join('\n');
}

export function exportLeadsToCSV() {
  const leads = getAllLeads();
  if (leads.length === 0) return null;

  const headers = [
    'Reference ID',
    'Date Created',
    'Status',
    'Client Name',
    'Phone',
    'Email',
    'From',
    'To',
    'Departure Date',
    'Passengers',
    'Aircraft',
    'Estimated Price',
    'Notes'
  ];

  const rows = leads.map(l => [
    `"${l.id}"`,
    `"${new Date(l.timestamp).toLocaleString()}"`,
    `"${l.status}"`,
    `"${(l.clientName || '').replace(/"/g, '""')}"`,
    `"${(l.clientPhone || '').replace(/"/g, '""')}"`,
    `"${(l.clientEmail || '').replace(/"/g, '""')}"`,
    `"${l.origin?.iata || l.fromCity || ''}"`,
    `"${l.destination?.iata || l.toCity || ''}"`,
    `"${l.departureDate || ''}"`,
    `"${l.passengers || l.passengerCount || ''}"`,
    `"${l.aircraftName || l.aircraft?.name || ''}"`,
    `"${l.formattedPrice || l.estimatedTotal || ''}"`,
    `"${(l.conciergeNotes || '').replace(/"/g, '""')}"`
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
