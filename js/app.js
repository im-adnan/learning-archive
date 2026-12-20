/**
 * FlyHigh Private Aviation - Master Application Controller
 */

import { AIRPORTS, findAirport } from './data/airports.js';
import { AIRCRAFT_CATEGORIES, getAircraftById } from './data/aircraft.js';
import { EMPTY_LEGS } from './data/emptyLegs.js';
import { generateFlightQuote, formatCurrency, calculateGreatCircleDistance } from './calculator.js';
import { saveLead, getAllLeads, updateLead, createWhatsAppDispatchLink, exportLeadsToCSV } from './leads.js';

// Global Application State
const state = {
  currency: 'USD', // 'USD' | 'INR'
  tripType: 'oneway', // 'oneway' | 'roundtrip'
  originAirport: AIRPORTS.find(a => a.iata === 'DEL') || AIRPORTS[0], // Default: Delhi
  destAirport: AIRPORTS.find(a => a.iata === 'DXB') || AIRPORTS[14], // Default: Dubai
  selectedAircraftId: 'midsize',
  passengers: 4,
  departureDate: getTomorrowFormattedDate(),
  returnDate: '',
  currentQuote: null,
  activeModal: null, // null | 'inquire' | 'brokerDesk' | 'emptyLegAlert' | 'success'
  submittedLead: null,
  brokerWhatsAppNumber: '919876543210' // Default contact
};

function getTomorrowFormattedDate() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().split('T')[0];
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  initCurrencyToggle();
  initAirportSelectors();
  initTripControls();
  initAircraftGrid();
  initEmptyLegsSection();
  initFleetExplorer();
  initBrokerDesk();
  initModals();

  // Run initial calculation with defaults (DEL -> DXB)
  recalculateQuote();
  updateBrokerBadge();
});

// Currency Switcher
function initCurrencyToggle() {
  const btnUSD = document.getElementById('currencyUSD');
  const btnINR = document.getElementById('currencyINR');

  if (btnUSD && btnINR) {
    btnUSD.addEventListener('click', () => {
      state.currency = 'USD';
      btnUSD.classList.add('bg-gold-500', 'text-slate-950', 'font-bold');
      btnUSD.classList.remove('text-slate-300');
      btnINR.classList.remove('bg-gold-500', 'text-slate-950', 'font-bold');
      btnINR.classList.add('text-slate-300');
      recalculateQuote();
      renderEmptyLegs();
    });

    btnINR.addEventListener('click', () => {
      state.currency = 'INR';
      btnINR.classList.add('bg-gold-500', 'text-slate-950', 'font-bold');
      btnINR.classList.remove('text-slate-300');
      btnUSD.classList.remove('bg-gold-500', 'text-slate-950', 'font-bold');
      btnUSD.classList.add('text-slate-300');
      recalculateQuote();
      renderEmptyLegs();
    });
  }
}

// Airport Search Autocomplete & Selection
function initAirportSelectors() {
  const originInput = document.getElementById('originInput');
  const originDropdown = document.getElementById('originDropdown');
  const destInput = document.getElementById('destInput');
  const destDropdown = document.getElementById('destDropdown');
  const swapBtn = document.getElementById('swapRouteBtn');

  // Pre-fill default inputs
  if (state.originAirport) {
    originInput.value = `${state.originAirport.city} (${state.originAirport.iata}) - ${state.originAirport.name}`;
  }
  if (state.destAirport) {
    destInput.value = `${state.destAirport.city} (${state.destAirport.iata}) - ${state.destAirport.name}`;
  }

  setupAutocomplete(originInput, originDropdown, airport => {
    state.originAirport = airport;
    originInput.value = `${airport.city} (${airport.iata}) - ${airport.name}`;
    recalculateQuote();
  });

  setupAutocomplete(destInput, destDropdown, airport => {
    state.destAirport = airport;
    destInput.value = `${airport.city} (${airport.iata}) - ${airport.name}`;
    recalculateQuote();
  });

  // Quick Airport Pills
  document.querySelectorAll('.quick-airport-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const iata = btn.dataset.iata;
      const target = btn.dataset.target; // 'origin' or 'dest'
      const airport = AIRPORTS.find(a => a.iata === iata);
      if (!airport) return;

      if (target === 'origin') {
        state.originAirport = airport;
        originInput.value = `${airport.city} (${airport.iata}) - ${airport.name}`;
      } else {
        state.destAirport = airport;
        destInput.value = `${airport.city} (${airport.iata}) - ${airport.name}`;
      }
      recalculateQuote();
    });
  });

  // Swap Route Button
  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const temp = state.originAirport;
      state.originAirport = state.destAirport;
      state.destAirport = temp;

      originInput.value = state.originAirport
        ? `${state.originAirport.city} (${state.originAirport.iata}) - ${state.originAirport.name}`
        : '';
      destInput.value = state.destAirport
        ? `${state.destAirport.city} (${state.destAirport.iata}) - ${state.destAirport.name}`
        : '';
      recalculateQuote();
    });
  }
}

function setupAutocomplete(inputEl, dropdownEl, onSelect) {
  if (!inputEl || !dropdownEl) return;

  inputEl.addEventListener('focus', () => {
    renderDropdownItems(inputEl.value.trim(), dropdownEl, onSelect);
    dropdownEl.classList.remove('hidden');
  });

  inputEl.addEventListener('input', () => {
    renderDropdownItems(inputEl.value.trim(), dropdownEl, onSelect);
    dropdownEl.classList.remove('hidden');
  });

  document.addEventListener('click', e => {
    if (!inputEl.contains(e.target) && !dropdownEl.contains(e.target)) {
      dropdownEl.classList.add('hidden');
    }
  });
}

function renderDropdownItems(query, dropdownEl, onSelect) {
  const matches = findAirport(query);
  dropdownEl.innerHTML = '';

  if (matches.length === 0) {
    dropdownEl.innerHTML = `<div class="p-3 text-sm text-slate-400">No matching business aviation airports found. Try city or IATA code.</div>`;
    return;
  }

  matches.slice(0, 7).forEach(airport => {
    const item = document.createElement('div');
    item.className = 'autocomplete-item flex items-center justify-between text-left';
    item.innerHTML = `
      <div>
        <div class="font-semibold text-white flex items-center gap-2">
          <span class="text-xs bg-amber-500/20 text-amber-300 font-mono px-1.5 py-0.5 rounded">${airport.iata}</span>
          <span>${airport.city}, ${airport.country}</span>
        </div>
        <div class="text-xs text-slate-400 truncate max-w-xs">${airport.name}</div>
      </div>
      <div class="text-right text-xs text-slate-500 font-mono">
        ${(airport.runwayFt).toLocaleString()} ft rwy
      </div>
    `;

    item.addEventListener('click', () => {
      onSelect(airport);
      dropdownEl.classList.add('hidden');
    });

    dropdownEl.appendChild(item);
  });
}

// Trip Controls (Dates, Passengers, One-way vs Round-trip)
function initTripControls() {
  const onewayTab = document.getElementById('tripOnewayTab');
  const roundtripTab = document.getElementById('tripRoundtripTab');
  const returnDateContainer = document.getElementById('returnDateContainer');
  const depDateInput = document.getElementById('departureDateInput');
  const retDateInput = document.getElementById('returnDateInput');
  const paxSelect = document.getElementById('passengerSelect');

  if (depDateInput) {
    depDateInput.value = state.departureDate;
    depDateInput.addEventListener('change', e => {
      state.departureDate = e.target.value;
      recalculateQuote();
    });
  }

  if (retDateInput) {
    retDateInput.addEventListener('change', e => {
      state.returnDate = e.target.value;
      recalculateQuote();
    });
  }

  if (paxSelect) {
    paxSelect.value = state.passengers;
    paxSelect.addEventListener('change', e => {
      state.passengers = parseInt(e.target.value, 10);
      recalculateQuote();
    });
  }

  if (onewayTab && roundtripTab) {
    onewayTab.addEventListener('click', () => {
      state.tripType = 'oneway';
      onewayTab.classList.add('bg-gold-primary', 'text-slate-950', 'font-semibold');
      onewayTab.classList.remove('text-slate-400');
      roundtripTab.classList.remove('bg-gold-primary', 'text-slate-950', 'font-semibold');
      roundtripTab.classList.add('text-slate-400');
      if (returnDateContainer) returnDateContainer.classList.add('hidden');
      recalculateQuote();
    });

    roundtripTab.addEventListener('click', () => {
      state.tripType = 'roundtrip';
      roundtripTab.classList.add('bg-gold-primary', 'text-slate-950', 'font-semibold');
      roundtripTab.classList.remove('text-slate-400');
      onewayTab.classList.remove('bg-gold-primary', 'text-slate-950', 'font-semibold');
      onewayTab.classList.add('text-slate-400');
      if (returnDateContainer) returnDateContainer.classList.remove('hidden');
      if (!state.returnDate && state.departureDate) {
        const d = new Date(state.departureDate);
        d.setDate(d.getDate() + 3);
        state.returnDate = d.toISOString().split('T')[0];
        if (retDateInput) retDateInput.value = state.returnDate;
      }
      recalculateQuote();
    });
  }
}

// Recalculates flight quote and updates UI
function recalculateQuote() {
  if (!state.originAirport || !state.destAirport) return;

  const quote = generateFlightQuote({
    originAirport: state.originAirport,
    destAirport: state.destAirport,
    aircraftId: state.selectedAircraftId,
    tripType: state.tripType,
    passengerCount: state.passengers,
    currency: state.currency
  });

  state.currentQuote = quote;
  renderRouteSummary(quote);
  renderAircraftCategoryGrid();
  renderQuoteBreakdown(quote);
}

function renderRouteSummary(quote) {
  const summaryEl = document.getElementById('routeSummaryBar');
  if (!summaryEl) return;

  summaryEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
        </div>
        <div>
          <div class="text-xs text-slate-400 uppercase tracking-wider font-semibold">Selected Corridor</div>
          <div class="text-base font-bold text-white flex items-center gap-2">
            <span>${quote.origin.city} (${quote.origin.iata})</span>
            <span class="text-amber-400">➔</span>
            <span>${quote.destination.city} (${quote.destination.iata})</span>
            <span class="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-normal">
              ${quote.tripType === 'roundtrip' ? 'Round-Trip' : 'One-Way'}
            </span>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-6">
        <div>
          <div class="text-xs text-slate-400">Direct Distance</div>
          <div class="text-sm font-semibold text-white font-mono">${quote.directDistanceNM.toLocaleString()} NM</div>
        </div>
        <div>
          <div class="text-xs text-slate-400">Est. Flight Time</div>
          <div class="text-sm font-semibold text-amber-300 font-mono">${quote.singleLegBlockTime}</div>
        </div>
        <div>
          <div class="text-xs text-slate-400">Total Block Hours</div>
          <div class="text-sm font-semibold text-white font-mono">${quote.totalBlockHours} hrs</div>
        </div>
      </div>
    </div>
  `;
}

// Grid of Aircraft Categories
function initAircraftGrid() {
  renderAircraftCategoryGrid();
}

function renderAircraftCategoryGrid() {
  const container = document.getElementById('aircraftCategoryGrid');
  if (!container || !state.currentQuote) return;

  container.innerHTML = '';

  AIRCRAFT_CATEGORIES.forEach(category => {
    // Generate quote for this specific category
    const catQuote = generateFlightQuote({
      originAirport: state.originAirport,
      destAirport: state.destAirport,
      aircraftId: category.id,
      tripType: state.tripType,
      passengerCount: state.passengers,
      currency: state.currency
    });

    const isSelected = state.selectedAircraftId === category.id;
    const isPaxOverCapacity = state.passengers > category.pax;
    const needsFuelStop = catQuote.requiresFuelStop;

    const card = document.createElement('div');
    card.className = `aircraft-card glass-panel rounded-xl p-5 relative overflow-hidden flex flex-col justify-between ${isSelected ? 'selected' : ''}`;
    
    card.innerHTML = `
      ${isSelected ? '<div class="absolute top-0 right-0 bg-amber-500 text-slate-950 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-bl-lg">Selected Category</div>' : ''}
      
      <div>
        <div class="flex justify-between items-start mb-2">
          <div>
            <h4 class="text-lg font-bold text-white">${category.name}</h4>
            <p class="text-xs text-slate-400">${category.typicalModels.split(',')[0]} or similar</p>
          </div>
        </div>

        <div class="my-3 grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center">
          <div>
            <div class="text-[10px] text-slate-400 uppercase">Capacity</div>
            <div class="text-xs font-bold ${isPaxOverCapacity ? 'text-red-400' : 'text-slate-200'}">${category.pax} Pax</div>
          </div>
          <div>
            <div class="text-[10px] text-slate-400 uppercase">Speed</div>
            <div class="text-xs font-bold text-slate-200">${category.speedKnots} kts</div>
          </div>
          <div>
            <div class="text-[10px] text-slate-400 uppercase">Range</div>
            <div class="text-xs font-bold text-slate-200">${category.rangeNM.toLocaleString()} NM</div>
          </div>
        </div>

        ${needsFuelStop ? `
          <div class="mb-2 p-1.5 rounded bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300 flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
            <span>Fuel stop required (${catQuote.technicalStops} stop)</span>
          </div>
        ` : ''}

        ${isPaxOverCapacity ? `
          <div class="mb-2 p-1.5 rounded bg-red-500/10 border border-red-500/20 text-[11px] text-red-300">
            Exceeds max ${category.pax} passengers
          </div>
        ` : ''}
      </div>

      <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-end justify-between">
        <div>
          <div class="text-[11px] text-slate-400">Estimated Charter</div>
          <div class="text-xl font-extrabold text-gold-gradient font-mono">
            ${formatCurrency(catQuote.breakdown.estimatedTotal, state.currency)}
          </div>
        </div>
        <button class="select-category-btn px-3 py-1.5 rounded-lg text-xs font-semibold ${isSelected ? 'bg-amber-500 text-slate-950 font-bold' : 'btn-outline-gold'}">
          ${isSelected ? 'Active' : 'Select'}
        </button>
      </div>
    `;

    card.addEventListener('click', () => {
      state.selectedAircraftId = category.id;
      recalculateQuote();
    });

    container.appendChild(card);
  });
}

// Price Breakdown Panel
function renderQuoteBreakdown(quote) {
  const breakdownContainer = document.getElementById('priceBreakdownContainer');
  if (!breakdownContainer || !quote) return;

  const b = quote.breakdown;
  const isUSD = state.currency === 'USD';

  breakdownContainer.innerHTML = `
    <div class="glass-panel-gold p-6 rounded-2xl">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span class="text-xs uppercase tracking-wider font-semibold text-amber-400">Direct Operator Estimate</span>
          <h3 class="text-2xl font-bold text-white mt-1">${quote.aircraft.name} (${quote.tripType === 'roundtrip' ? 'Round-Trip' : 'One-Way'})</h3>
          <p class="text-xs text-slate-400">Based on ${quote.totalBlockHours} billable block hours @ ${formatCurrency(isUSD ? quote.aircraft.hourlyRateUSD : quote.aircraft.hourlyRateINR, state.currency)}/hr</p>
        </div>
        <div class="text-right">
          <div class="text-3xl font-black text-gold-gradient font-mono">
            ${formatCurrency(b.estimatedTotal, state.currency)}
          </div>
          <div class="text-xs text-emerald-400 mt-1 flex items-center md:justify-end gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            <span>Operator direct pricing guarantee</span>
          </div>
        </div>
      </div>

      <!-- Itemized Table -->
      <div class="py-4 space-y-2.5 text-sm">
        <div class="flex justify-between text-slate-300">
          <span>Base Aircraft Charter (${quote.totalBlockHours} block hrs)</span>
          <span class="font-mono text-white">${formatCurrency(b.baseFlightCost, state.currency)}</span>
        </div>
        <div class="flex justify-between text-slate-300">
          <span>Estimated Jet-A Fuel Surcharge (~12%)</span>
          <span class="font-mono text-white">${formatCurrency(b.fuelSurcharge, state.currency)}</span>
        </div>
        <div class="flex justify-between text-slate-300">
          <span>FBO Handling, VIP Ramp & Landing Fees</span>
          <span class="font-mono text-white">${formatCurrency(b.landingAndFBOFees, state.currency)}</span>
        </div>
        ${b.fuelStopFee > 0 ? `
          <div class="flex justify-between text-amber-300">
            <span>Technical Fuel Stop Allowance (${quote.technicalStops} stop)</span>
            <span class="font-mono">${formatCurrency(b.fuelStopFee, state.currency)}</span>
          </div>
        ` : ''}
        <div class="flex justify-between text-slate-300">
          <span>Statutory Aviation Fees & Handling Taxes (~6%)</span>
          <span class="font-mono text-white">${formatCurrency(b.estimatedTaxes, state.currency)}</span>
        </div>
      </div>

      <!-- Zero-Capital Broker Revenue Highlight -->
      <div class="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="text-amber-400 font-bold text-xs uppercase tracking-wider">Broker Affiliate Model:</span>
          <span class="text-xs text-slate-300">Estimated 4% commission payable on flight closing</span>
        </div>
        <span class="text-sm font-bold text-amber-400 font-mono">
          +${formatCurrency(b.estimatedBrokerCommission, state.currency)}
        </span>
      </div>

      <!-- CTA Buttons -->
      <div class="mt-6 flex flex-col sm:flex-row gap-3">
        <button id="bookQuoteBtn" class="btn-gold flex-1 py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-base">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          <span>Request VIP Flight Quote & Lock Price</span>
        </button>

        <button id="quickWhatsAppBtn" class="btn-outline-gold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 text-sm">
          <svg class="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          <span>Instant WhatsApp RFQ</span>
        </button>
      </div>
    </div>
  `;

  document.getElementById('bookQuoteBtn')?.addEventListener('click', () => {
    openInquiryModal({
      isCuratedEmptyLeg: false,
      origin: quote.origin,
      destination: quote.destination,
      aircraftName: quote.aircraft.name,
      aircraftId: quote.aircraft.id,
      departureDate: state.departureDate,
      returnDate: quote.tripType === 'roundtrip' ? state.returnDate : null,
      passengers: state.passengers,
      estimatedTotal: quote.breakdown.estimatedTotal,
      formattedPrice: formatCurrency(quote.breakdown.estimatedTotal, state.currency)
    });
  });

  document.getElementById('quickWhatsAppBtn')?.addEventListener('click', () => {
    const payload = {
      id: 'QUOTE-' + Math.floor(1000 + Math.random() * 9000),
      origin: quote.origin,
      destination: quote.destination,
      aircraftName: quote.aircraft.name,
      departureDate: state.departureDate,
      returnDate: quote.tripType === 'roundtrip' ? state.returnDate : null,
      passengers: state.passengers,
      formattedPrice: formatCurrency(quote.breakdown.estimatedTotal, state.currency),
      clientName: 'VIP Client (Direct Web Inquiry)',
      clientPhone: 'Pending',
      conciergeNotes: 'Instant quote requested from dynamic pricing engine.'
    };
    const waUrl = createWhatsAppDispatchLink(payload, state.brokerWhatsAppNumber);
    window.open(waUrl, '_blank');
  });
}

// Empty-Leg Deals Section
function initEmptyLegsSection() {
  renderEmptyLegs();
}

function renderEmptyLegs() {
  const container = document.getElementById('emptyLegsGrid');
  if (!container) return;

  container.innerHTML = '';

  EMPTY_LEGS.forEach(deal => {
    const isUSD = state.currency === 'USD';
    const normalPrice = isUSD ? deal.normalPriceUSD : deal.normalPriceINR;
    const dealPrice = isUSD ? deal.emptyLegPriceUSD : deal.emptyLegPriceINR;

    const card = document.createElement('div');
    card.className = 'glass-panel rounded-2xl p-5 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between';

    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="pulse-badge inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>${deal.discountPercent}% OFF EMPTY LEG</span>
          </span>
          <span class="text-xs text-slate-400 font-mono">${deal.departureDate}</span>
        </div>

        <div class="flex items-center justify-between my-3">
          <div>
            <div class="text-2xl font-black text-white font-mono">${deal.fromIata}</div>
            <div class="text-xs text-slate-300 font-medium">${deal.fromCity}</div>
          </div>
          <div class="flex flex-col items-center px-4">
            <span class="text-[10px] text-amber-400 uppercase tracking-widest font-mono">NON-STOP</span>
            <div class="w-16 h-[2px] bg-amber-500/40 relative my-1">
              <div class="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-amber-400 rotate-45"></div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-2xl font-black text-white font-mono">${deal.toIata}</div>
            <div class="text-xs text-slate-300 font-medium">${deal.toCity}</div>
          </div>
        </div>

        <div class="py-2.5 px-3 rounded-xl bg-slate-900/60 border border-slate-800/80 my-3 text-xs">
          <div class="flex justify-between text-slate-300 mb-1">
            <span class="text-slate-400">Aircraft:</span>
            <span class="font-semibold text-white">${deal.aircraftName}</span>
          </div>
          <div class="flex justify-between text-slate-300">
            <span class="text-slate-400">Seating:</span>
            <span>Up to ${deal.paxMax} Passengers</span>
          </div>
        </div>
      </div>

      <div class="mt-2 pt-3 border-t border-slate-800 flex items-center justify-between">
        <div>
          <div class="text-xs line-through text-slate-500">
            ${formatCurrency(normalPrice, state.currency)}
          </div>
          <div class="text-xl font-black text-gold-gradient font-mono">
            ${formatCurrency(dealPrice, state.currency)}
          </div>
        </div>
        <button class="claim-empty-leg-btn btn-gold px-4 py-2 rounded-xl text-xs font-bold">
          Claim Empty Leg
        </button>
      </div>
    `;

    card.querySelector('.claim-empty-leg-btn').addEventListener('click', () => {
      openInquiryModal({
        isCuratedEmptyLeg: true,
        dealId: deal.id,
        fromCity: `${deal.fromCity} (${deal.fromIata})`,
        toCity: `${deal.toCity} (${deal.toIata})`,
        aircraftName: deal.aircraftName,
        departureDate: deal.departureDate,
        passengers: deal.paxMax,
        estimatedTotal: dealPrice,
        formattedPrice: formatCurrency(dealPrice, state.currency),
        notes: `Inquiring for discounted empty leg ${deal.id} (${deal.fromIata} to ${deal.toIata}).`
      });
    });

    container.appendChild(card);
  });
}

// Fleet Explorer Showcase
function initFleetExplorer() {
  const container = document.getElementById('fleetShowcaseContainer');
  if (!container) return;

  container.innerHTML = '';

  AIRCRAFT_CATEGORIES.forEach(ac => {
    const card = document.createElement('div');
    card.className = 'glass-panel rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between';

    card.innerHTML = `
      <div class="h-44 overflow-hidden relative">
        <img src="${ac.image}" alt="${ac.name}" class="w-full h-full object-cover transition duration-500 hover:scale-105">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-900/80 text-amber-300 backdrop-blur-md border border-amber-500/20">
          ${ac.name}
        </span>
      </div>

      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 class="text-lg font-bold text-white mb-1">${ac.typicalModels}</h4>
          <p class="text-xs text-slate-400 mb-4">${ac.description}</p>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs py-3 border-t border-slate-800 font-mono">
          <div class="text-slate-400">Max Range: <span class="text-white">${ac.rangeNM.toLocaleString()} NM</span></div>
          <div class="text-slate-400">Max Pax: <span class="text-white">${ac.pax} Guests</span></div>
          <div class="text-slate-400">Speed: <span class="text-white">${ac.speedKnots} kts</span></div>
          <div class="text-slate-400">Rate: <span class="text-amber-400 font-bold">$${ac.hourlyRateUSD.toLocaleString()}/hr</span></div>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// Modal System & Lead Submission
function initModals() {
  const closeButtons = document.querySelectorAll('.close-modal-btn');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => closeModal());
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal();
    });
  });

  // RFQ Submission Form
  const leadForm = document.getElementById('inquiryForm');
  if (leadForm) {
    leadForm.addEventListener('submit', e => {
      e.preventDefault();
      handleLeadSubmission();
    });
  }

  // Broker Desk Open
  document.getElementById('openBrokerDeskBtn')?.addEventListener('click', () => {
    openBrokerDesk();
  });

  // Empty Leg Alert Modal Open
  document.getElementById('subscribeEmptyLegsBtn')?.addEventListener('click', () => {
    const modal = document.getElementById('emptyLegAlertModal');
    if (modal) modal.classList.remove('hidden');
  });

  // Empty Leg Alert Form
  document.getElementById('emptyLegAlertForm')?.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thank you. You have been added to the VIP Empty Leg alert dispatcher.');
    document.getElementById('emptyLegAlertModal')?.classList.add('hidden');
  });
}

let activeInquiryContext = null;

function openInquiryModal(context) {
  activeInquiryContext = context;
  const modal = document.getElementById('inquiryModal');
  if (!modal) return;

  const titleEl = document.getElementById('modalRouteTitle');
  const detailsEl = document.getElementById('modalFlightDetails');

  const originText = context.origin ? `${context.origin.city} (${context.origin.iata})` : context.fromCity;
  const destText = context.destination ? `${context.destination.city} (${context.destination.iata})` : context.toCity;

  if (titleEl) {
    titleEl.innerText = `${originText} ➔ ${destText}`;
  }

  if (detailsEl) {
    detailsEl.innerHTML = `
      <div class="grid grid-cols-2 gap-2 text-xs">
        <div><span class="text-slate-400">Aircraft:</span> <span class="text-white font-semibold">${context.aircraftName}</span></div>
        <div><span class="text-slate-400">Passengers:</span> <span class="text-white font-semibold">${context.passengers} Pax</span></div>
        <div><span class="text-slate-400">Date:</span> <span class="text-white font-semibold">${context.departureDate}</span></div>
        <div><span class="text-slate-400">Estimate:</span> <span class="text-amber-400 font-bold font-mono">${context.formattedPrice}</span></div>
      </div>
    `;
  }

  modal.classList.remove('hidden');
}

function handleLeadSubmission() {
  const name = document.getElementById('clientNameInput')?.value;
  const phone = document.getElementById('clientPhoneInput')?.value;
  const email = document.getElementById('clientEmailInput')?.value;
  const notes = document.getElementById('clientNotesInput')?.value;

  if (!name || !phone) {
    alert('Please enter your Name and WhatsApp/Phone number.');
    return;
  }

  const payload = {
    ...activeInquiryContext,
    clientName: name,
    clientPhone: phone,
    clientEmail: email,
    conciergeNotes: notes
  };

  const savedLead = saveLead(payload);
  state.submittedLead = savedLead;

  closeModal();
  updateBrokerBadge();
  showSuccessModal(savedLead);
}

function showSuccessModal(lead) {
  const modal = document.getElementById('successModal');
  if (!modal) return;

  document.getElementById('successLeadRef').innerText = lead.id;
  const waBtn = document.getElementById('successWhatsAppBtn');

  if (waBtn) {
    waBtn.onclick = () => {
      const waUrl = createWhatsAppDispatchLink(lead, state.brokerWhatsAppNumber);
      window.open(waUrl, '_blank');
    };
  }

  modal.classList.remove('hidden');
}

function closeModal() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
}

// Broker Desk (Admin View for Leads Management)
function initBrokerDesk() {
  const exportBtn = document.getElementById('exportLeadsBtn');
  const brokerPhoneInput = document.getElementById('brokerPhoneConfigInput');

  if (brokerPhoneInput) {
    brokerPhoneInput.value = state.brokerWhatsAppNumber;
    brokerPhoneInput.addEventListener('change', e => {
      state.brokerWhatsAppNumber = e.target.value.trim();
      alert(`Broker dispatch phone updated to +${state.brokerWhatsAppNumber}`);
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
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
    });
  }
}

function updateBrokerBadge() {
  const countBadge = document.getElementById('brokerLeadsCountBadge');
  const leads = getAllLeads();
  if (countBadge) {
    countBadge.innerText = leads.length;
    if (leads.length > 0) {
      countBadge.classList.remove('hidden');
    } else {
      countBadge.classList.add('hidden');
    }
  }
}

function openBrokerDesk() {
  const modal = document.getElementById('brokerDeskModal');
  if (!modal) return;

  const tableBody = document.getElementById('brokerLeadsTableBody');
  const leads = getAllLeads();

  if (tableBody) {
    tableBody.innerHTML = '';
    if (leads.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" class="p-6 text-center text-slate-500 text-sm">No flight inquiries captured yet. Try testing a flight quote or claiming an empty leg!</td></tr>`;
    } else {
      leads.forEach(l => {
        const row = document.createElement('tr');
        row.className = 'border-b border-slate-800 text-xs hover:bg-slate-900/40';

        const originText = l.origin ? `${l.origin.city} (${l.origin.iata})` : l.fromCity;
        const destText = l.destination ? `${l.destination.city} (${l.destination.iata})` : l.toCity;

        row.innerHTML = `
          <td class="p-3 font-mono text-amber-400 font-bold">${l.id}</td>
          <td class="p-3 text-slate-300">${new Date(l.timestamp).toLocaleDateString()}</td>
          <td class="p-3 font-medium text-white">${l.clientName}<br><span class="text-slate-400 font-mono">${l.clientPhone}</span></td>
          <td class="p-3 text-slate-300">${originText} ➔ ${destText}<br><span class="text-slate-500">${l.aircraftName || 'Any'}</span></td>
          <td class="p-3 font-mono text-white font-semibold">${l.formattedPrice || '$' + l.estimatedTotal}</td>
          <td class="p-3">
            <select class="lead-status-select bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs" data-id="${l.id}">
              <option value="New Inquiry" ${l.status === 'New Inquiry' ? 'selected' : ''}>New Inquiry</option>
              <option value="Sent to Operator" ${l.status === 'Sent to Operator' ? 'selected' : ''}>Sent to Operator</option>
              <option value="Quoted" ${l.status === 'Quoted' ? 'selected' : ''}>Quoted</option>
              <option value="Confirmed" ${l.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
              <option value="Archived" ${l.status === 'Archived' ? 'selected' : ''}>Archived</option>
            </select>
          </td>
          <td class="p-3 text-right">
            <button class="dispatch-wa-btn px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 font-medium">
              WhatsApp
            </button>
          </td>
        `;

        row.querySelector('.lead-status-select').addEventListener('change', e => {
          updateLead(l.id, { status: e.target.value });
        });

        row.querySelector('.dispatch-wa-btn').addEventListener('click', () => {
          const waUrl = createWhatsAppDispatchLink(l, state.brokerWhatsAppNumber);
          window.open(waUrl, '_blank');
        });

        tableBody.appendChild(row);
      });
    }
  }

  modal.classList.remove('hidden');
}
