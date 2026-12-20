import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import QuotingEngine from './components/QuotingEngine.jsx';
import RouteSummary from './components/RouteSummary.jsx';
import FlightPathVisualizer from './components/FlightPathVisualizer.jsx';
import AircraftCard from './components/AircraftCard.jsx';
import PriceBreakdown from './components/PriceBreakdown.jsx';
import EmptyLegsSection from './components/EmptyLegsSection.jsx';
import FleetExplorer from './components/FleetExplorer.jsx';
import BrokerPartnership from './components/BrokerPartnership.jsx';
import Footer from './components/Footer.jsx';
import InquiryModal from './components/InquiryModal.jsx';
import SuccessModal from './components/SuccessModal.jsx';
import BrokerDeskModal from './components/BrokerDeskModal.jsx';
import EmptyLegAlertModal from './components/EmptyLegAlertModal.jsx';

import { AIRPORTS } from './data/airports.js';
import { AIRCRAFT_CATEGORIES } from './data/aircraft.js';
import { generateFlightQuote, formatCurrency } from './utils/calculator.js';
import { getAllLeads, saveLead, DEFAULT_BROKER_WHATSAPP, createWhatsAppDispatchLink } from './utils/leads.js';

export default function App() {
  // Global State
  const [currency, setCurrency] = useState('USD');
  const [tripType, setTripType] = useState('oneway');
  const [origin, setOrigin] = useState(AIRPORTS.find(a => a.iata === 'DEL') || AIRPORTS[0]);
  const [destination, setDestination] = useState(AIRPORTS.find(a => a.iata === 'DXB') || AIRPORTS[14]);
  const [selectedAircraftId, setSelectedAircraftId] = useState('midsize');
  const [passengers, setPassengers] = useState(4);
  const [departureDate, setDepartureDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });
  const [returnDate, setReturnDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 6);
    return d.toISOString().split('T')[0];
  });

  // Leads & Broker Settings
  const [leads, setLeads] = useState([]);
  const [brokerPhone, setBrokerPhone] = useState(DEFAULT_BROKER_WHATSAPP);

  // Modals
  const [isBrokerDeskOpen, setIsBrokerDeskOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [activeInquiryContext, setActiveInquiryContext] = useState(null);
  const [submittedLead, setSubmittedLead] = useState(null);

  // Load leads on mount
  useEffect(() => {
    setLeads(getAllLeads());
  }, []);

  const refreshLeads = () => {
    setLeads(getAllLeads());
  };

  // Dynamic Flight Quote for the selected aircraft
  const currentQuote = useMemo(() => {
    if (!origin || !destination) return null;
    return generateFlightQuote({
      originAirport: origin,
      destAirport: destination,
      aircraftId: selectedAircraftId,
      tripType,
      passengerCount: passengers,
      currency
    });
  }, [origin, destination, selectedAircraftId, tripType, passengers, currency]);

  // Quotes map for all aircraft categories
  const categoryQuotes = useMemo(() => {
    if (!origin || !destination) return {};
    const map = {};
    AIRCRAFT_CATEGORIES.forEach(cat => {
      map[cat.id] = generateFlightQuote({
        originAirport: origin,
        destAirport: destination,
        aircraftId: cat.id,
        tripType,
        passengerCount: passengers,
        currency
      });
    });
    return map;
  }, [origin, destination, tripType, passengers, currency]);

  // Handlers
  const handleOpenInquiry = () => {
    if (!currentQuote) return;
    setActiveInquiryContext({
      isCuratedEmptyLeg: false,
      origin: currentQuote.origin,
      destination: currentQuote.destination,
      aircraftName: currentQuote.aircraft.name,
      aircraftId: currentQuote.aircraft.id,
      departureDate,
      returnDate: tripType === 'roundtrip' ? returnDate : null,
      passengers,
      estimatedTotal: currentQuote.breakdown.estimatedTotal,
      formattedPrice: formatCurrency(currentQuote.breakdown.estimatedTotal, currency)
    });
    setIsInquiryOpen(true);
  };

  const handleQuickWhatsApp = () => {
    if (!currentQuote) return;
    const dummyLead = {
      id: 'QUOTE-' + Math.floor(1000 + Math.random() * 9000),
      origin: currentQuote.origin,
      destination: currentQuote.destination,
      aircraftName: currentQuote.aircraft.name,
      departureDate,
      returnDate: tripType === 'roundtrip' ? returnDate : null,
      passengers,
      formattedPrice: formatCurrency(currentQuote.breakdown.estimatedTotal, currency),
      clientName: 'VIP Client (Direct Web RFQ)',
      clientPhone: 'Pending',
      conciergeNotes: 'Instant quote requested from dynamic pricing engine.'
    };
    const waUrl = createWhatsAppDispatchLink(dummyLead, brokerPhone);
    window.open(waUrl, '_blank');
  };

  const handleClaimEmptyLeg = (corridor, dealPrice) => {
    setActiveInquiryContext({
      isCuratedEmptyLeg: true,
      dealId: corridor.id,
      fromCity: `${corridor.fromCity} (${corridor.fromIata})`,
      toCity: `${corridor.toCity} (${corridor.toIata})`,
      aircraftName: corridor.aircraftClass,
      departureDate: departureDate || 'Flexible Travel Window',
      passengers: corridor.paxMax,
      estimatedTotal: dealPrice,
      formattedPrice: formatCurrency(dealPrice, currency),
      notes: `Inquiring for empty-leg repositioning clearance on ${corridor.fromIata} ➔ ${corridor.toIata} corridor.`
    });
    setIsInquiryOpen(true);
  };

  const handleLeadSubmit = leadData => {
    const saved = saveLead(leadData);
    setSubmittedLead(saved);
    refreshLeads();
    setIsInquiryOpen(false);
    setIsSuccessOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0d14] text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950">
      <Navbar
        currency={currency}
        setCurrency={setCurrency}
        leadsCount={leads.length}
        onOpenBrokerDesk={() => setIsBrokerDeskOpen(true)}
      />

      <main className="flex-1">
        <Hero />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuotingEngine
            origin={origin}
            setOrigin={setOrigin}
            destination={destination}
            setDestination={setDestination}
            tripType={tripType}
            setTripType={setTripType}
            departureDate={departureDate}
            setDepartureDate={setDepartureDate}
            returnDate={returnDate}
            setReturnDate={setReturnDate}
            passengers={passengers}
            setPassengers={setPassengers}
          />

          <RouteSummary quote={currentQuote} />

          <FlightPathVisualizer quote={currentQuote} />

          {/* Aircraft Classes Grid */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white">Compare Aircraft Classes</h2>
              <p className="text-xs text-slate-400">Click any aircraft category to update your itemized charter quote.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
            {AIRCRAFT_CATEGORIES.map(category => (
              <AircraftCard
                key={category.id}
                category={category}
                quote={categoryQuotes[category.id]}
                currency={currency}
                passengers={passengers}
                isSelected={selectedAircraftId === category.id}
                onSelect={() => setSelectedAircraftId(category.id)}
              />
            ))}
          </div>

          <PriceBreakdown
            quote={currentQuote}
            currency={currency}
            onRequestQuote={handleOpenInquiry}
            onQuickWhatsApp={handleQuickWhatsApp}
          />
        </div>

        <EmptyLegsSection
          currency={currency}
          onClaimEmptyLeg={handleClaimEmptyLeg}
          onOpenAlertModal={() => setIsAlertOpen(true)}
        />

        <FleetExplorer />

        <BrokerPartnership />
      </main>

      <Footer />

      {/* Modals */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        context={activeInquiryContext}
        onSubmit={handleLeadSubmit}
      />

      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
        lead={submittedLead}
        brokerPhone={brokerPhone}
      />

      <BrokerDeskModal
        isOpen={isBrokerDeskOpen}
        onClose={() => setIsBrokerDeskOpen(false)}
        leads={leads}
        onRefreshLeads={refreshLeads}
        brokerPhone={brokerPhone}
        setBrokerPhone={setBrokerPhone}
      />

      <EmptyLegAlertModal
        isOpen={isAlertOpen}
        onClose={() => setIsAlertOpen(false)}
      />
    </div>
  );
}
