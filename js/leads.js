/**
 * FlyHigh Lead Management & Broker Dispatch System
 * Captures flight inquiries, stores local CRM records, and formats instant WhatsApp / Email dispatch links.
 */

const LEADS_STORAGE_KEY = 'flyhigh_charter_leads';
const DEFAULT_BROKER_WHATSAPP = '919876543210'; // Customizable by owner

/**
 * Generates a unique VIP flight lead reference number.
 */
export function generateReferenceId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'FH-';
  for (let i = 0; i < 5; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ref;
}

/**
 * Retrieves all stored leads from localStorage.
 */
export function getAllLeads() {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to read leads:', err);
    return [];
  }
}

/**
 * Saves a new charter lead into the system.
 */
export function saveLead(leadData) {
  const leads = getAllLeads();
  const newLead = {
    id: generateReferenceId(),
    timestamp: new Date().toISOString(),
    status: 'New Inquiry', // 'New Inquiry' | 'Sent to Operator' | 'Quoted' | 'Confirmed' | 'Archived'
    ...leadData
  };

  leads.unshift(newLead);
  localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
  return newLead;
}

/**
 * Updates an existing lead status or broker notes.
 */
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

/**
 * Creates a formatted WhatsApp deep link for rapid operator or client contact.
 */
export function createWhatsAppDispatchLink(lead, brokerPhone = DEFAULT_BROKER_WHATSAPP) {
  const isEmptyLeg = lead.isCuratedEmptyLeg;
  const headline = isEmptyLeg
    ? `⚡ *FLYHIGH EMPTY-LEG VIP REQUEST* [${lead.id}]`
    : `✈️ *FLYHIGH CHARTER INQUIRY* [${lead.id}]`;

  const originText = lead.origin ? `${lead.origin.city} (${lead.origin.iata})` : lead.fromCity;
  const destText = lead.destination ? `${lead.destination.city} (${lead.destination.iata})` : lead.toCity;

  const textLines = [
    headline,
    ``,
    `*Route:* ${originText} ➔ ${destText}`,
    `*Aircraft:* ${lead.aircraftName || lead.aircraft?.name || 'Client Flexible'}`,
    `*Departure Date:* ${lead.departureDate || 'As soon as possible'}`,
    lead.returnDate ? `*Return Date:* ${lead.returnDate}` : null,
    `*Passengers:* ${lead.passengers || lead.passengerCount || 2} Pax`,
    `*Estimated Total:* ${lead.formattedPrice || '$' + (lead.estimatedTotal || 'TBD')}`,
    ``,
    `*Client Details:*`,
    `• Name: ${lead.clientName || 'VIP Guest'}`,
    `• Contact: ${lead.clientPhone || 'Not provided'}`,
    lead.clientEmail ? `• Email: ${lead.clientEmail}` : null,
    lead.conciergeNotes ? `• Special Requests: ${lead.conciergeNotes}` : null,
    ``,
    `_Dispatched via FlyHigh Aviation Zero-Capital Network_`
  ].filter(line => line !== null);

  const encodedMessage = encodeURIComponent(textLines.join('\n'));
  // Return standard WhatsApp web / mobile click-to-chat URL
  return `https://wa.me/${brokerPhone.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
}

/**
 * Exports current leads database to downloadable CSV format.
 */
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
