import React, { useState, useRef, useEffect } from 'react';
import { AIRPORTS, findAirport } from '../data/airports.js';
import { ArrowLeftRight, Calendar, Users, Info } from 'lucide-react';

export default function QuotingEngine({
  origin,
  setOrigin,
  destination,
  setDestination,
  tripType,
  setTripType,
  departureDate,
  setDepartureDate,
  returnDate,
  setReturnDate,
  passengers,
  setPassengers
}) {
  const [originQuery, setOriginQuery] = useState(origin ? `${origin.city} (${origin.iata}) - ${origin.name}` : '');
  const [destQuery, setDestQuery] = useState(destination ? `${destination.city} (${destination.iata}) - ${destination.name}` : '');
  const [originDropdownOpen, setOriginDropdownOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);

  const originRef = useRef(null);
  const destRef = useRef(null);

  // Sync queries when state changes externally (e.g. route swap or pills)
  useEffect(() => {
    if (origin) setOriginQuery(`${origin.city} (${origin.iata}) - ${origin.name}`);
  }, [origin]);

  useEffect(() => {
    if (destination) setDestQuery(`${destination.city} (${destination.iata}) - ${destination.name}`);
  }, [destination]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(e) {
      if (originRef.current && !originRef.current.contains(e.target)) {
        setOriginDropdownOpen(false);
      }
      if (destRef.current && !destRef.current.contains(e.target)) {
        setDestDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSwap = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const handleSelectQuickHub = (iata, target) => {
    const airport = AIRPORTS.find(a => a.iata === iata);
    if (!airport) return;
    if (target === 'origin') {
      setOrigin(airport);
      setOriginQuery(`${airport.city} (${airport.iata}) - ${airport.name}`);
    } else {
      setDestination(airport);
      setDestQuery(`${airport.city} (${airport.iata}) - ${airport.name}`);
    }
  };

  const originMatches = findAirport(originQuery).slice(0, 7);
  const destMatches = findAirport(destQuery).slice(0, 7);

  return (
    <div id="estimator" className="max-w-5xl mx-auto glass-panel-gold p-6 sm:p-8 rounded-2xl relative shadow-2xl mb-12">
      {/* Trip Type Tabs */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setTripType('oneway')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
              tripType === 'oneway' ? 'bg-gold-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            One-Way
          </button>
          <button
            onClick={() => setTripType('roundtrip')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
              tripType === 'roundtrip' ? 'bg-gold-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Round-Trip
          </button>
        </div>

        <div className="text-xs text-slate-400 flex items-center gap-1.5">
          <Info className="w-4 h-4 text-amber-400" />
          <span>Real-Time Block-Hour Calculation</span>
        </div>
      </div>

      {/* Origin, Swap, Destination Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Origin */}
        <div className="md:col-span-5 relative" ref={originRef}>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Departure Airport
          </label>
          <input
            type="text"
            value={originQuery}
            onChange={e => {
              setOriginQuery(e.target.value);
              setOriginDropdownOpen(true);
            }}
            onFocus={() => setOriginDropdownOpen(true)}
            placeholder="Type city or airport (DEL, BOM, DXB)..."
            className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition"
          />

          {originDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-[#151a24] border border-amber-500/40 rounded-xl max-h-64 overflow-y-auto z-50 shadow-2xl">
              {originMatches.length === 0 ? (
                <div className="p-3 text-sm text-slate-400">No matching business airports found.</div>
              ) : (
                originMatches.map(ap => (
                  <div
                    key={ap.iata}
                    onClick={() => {
                      setOrigin(ap);
                      setOriginQuery(`${ap.city} (${ap.iata}) - ${ap.name}`);
                      setOriginDropdownOpen(false);
                    }}
                    className="p-3 hover:bg-amber-500/15 cursor-pointer border-b border-white/5 flex items-center justify-between transition"
                  >
                    <div>
                      <div className="font-semibold text-white flex items-center gap-2">
                        <span className="text-xs bg-amber-500/20 text-amber-300 font-mono px-1.5 py-0.5 rounded">
                          {ap.iata}
                        </span>
                        <span>{ap.city}, {ap.country}</span>
                      </div>
                      <div className="text-xs text-slate-400 truncate max-w-xs">{ap.name}</div>
                    </div>
                    <div className="text-xs text-slate-500 font-mono">
                      {ap.runwayFt.toLocaleString()} ft
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Swap Button */}
        <div className="md:col-span-2 flex justify-center mt-2 md:mt-5">
          <button
            type="button"
            onClick={handleSwap}
            title="Swap Route"
            className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 hover:border-amber-500/60 flex items-center justify-center text-amber-400 transition hover:rotate-180"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>
        </div>

        {/* Destination */}
        <div className="md:col-span-5 relative" ref={destRef}>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Destination Airport
          </label>
          <input
            type="text"
            value={destQuery}
            onChange={e => {
              setDestQuery(e.target.value);
              setDestDropdownOpen(true);
            }}
            onFocus={() => setDestDropdownOpen(true)}
            placeholder="Type city or airport (DXB, NCE, TEB)..."
            className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition"
          />

          {destDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-[#151a24] border border-amber-500/40 rounded-xl max-h-64 overflow-y-auto z-50 shadow-2xl">
              {destMatches.length === 0 ? (
                <div className="p-3 text-sm text-slate-400">No matching business airports found.</div>
              ) : (
                destMatches.map(ap => (
                  <div
                    key={ap.iata}
                    onClick={() => {
                      setDestination(ap);
                      setDestQuery(`${ap.city} (${ap.iata}) - ${ap.name}`);
                      setDestDropdownOpen(false);
                    }}
                    className="p-3 hover:bg-amber-500/15 cursor-pointer border-b border-white/5 flex items-center justify-between transition"
                  >
                    <div>
                      <div className="font-semibold text-white flex items-center gap-2">
                        <span className="text-xs bg-amber-500/20 text-amber-300 font-mono px-1.5 py-0.5 rounded">
                          {ap.iata}
                        </span>
                        <span>{ap.city}, {ap.country}</span>
                      </div>
                      <div className="text-xs text-slate-400 truncate max-w-xs">{ap.name}</div>
                    </div>
                    <div className="text-xs text-slate-500 font-mono">
                      {ap.runwayFt.toLocaleString()} ft
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Quick VIP Hub Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500 font-semibold mr-1">Top Hubs:</span>
        <button onClick={() => handleSelectQuickHub('DEL', 'origin')} className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300">DEL (Delhi)</button>
        <button onClick={() => handleSelectQuickHub('BOM', 'origin')} className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300">BOM (Mumbai)</button>
        <button onClick={() => handleSelectQuickHub('DXB', 'dest')} className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300">DXB (Dubai)</button>
        <button onClick={() => handleSelectQuickHub('FAB', 'dest')} className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300">FAB (London)</button>
        <button onClick={() => handleSelectQuickHub('NCE', 'dest')} className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300">NCE (Nice/Monaco)</button>
        <button onClick={() => handleSelectQuickHub('TEB', 'dest')} className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300">TEB (New York)</button>
      </div>

      {/* Dates & Passengers */}
      <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Departure Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>Departure Date</span>
          </label>
          <input
            type="date"
            value={departureDate}
            onChange={e => setDepartureDate(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
          />
        </div>

        {/* Return Date (if roundtrip) */}
        {tripType === 'roundtrip' && (
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Return Date</span>
            </label>
            <input
              type="date"
              value={returnDate}
              onChange={e => setReturnDate(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
            />
          </div>
        )}

        {/* Passenger Count */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Passengers</span>
          </label>
          <select
            value={passengers}
            onChange={e => setPassengers(parseInt(e.target.value, 10))}
            className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
          >
            <option value="1">1 Passenger</option>
            <option value="2">2 Passengers</option>
            <option value="4">4 Passengers</option>
            <option value="6">6 Passengers</option>
            <option value="8">8 Passengers</option>
            <option value="10">10 Passengers</option>
            <option value="12">12 Passengers</option>
            <option value="16">16 Passengers</option>
          </select>
        </div>
      </div>
    </div>
  );
}
