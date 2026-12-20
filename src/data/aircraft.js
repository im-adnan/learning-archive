/**
 * Real-World Business Aviation Aircraft Database
 * Accurate manufacturer benchmarks, true cruising airspeeds (TAS), standard Part 135 block rates.
 */
export const AIRCRAFT_CATEGORIES = [
  {
    id: 'turboprop',
    name: 'Executive Turboprop',
    manufacturer: 'Pilatus / Beechcraft',
    typicalModels: 'Pilatus PC-12 NGX, King Air 350i',
    pax: 8,
    speedKnots: 285,
    rangeNM: 1550,
    minRunwayFt: 2450,
    hourlyRateUSD: 2400,
    hourlyRateINR: 200000,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
    description: 'High-utility pressurized turboprop. Certified for short, unimproved island and mountain runways inaccessible to conventional jets.'
  },
  {
    id: 'vlj',
    name: 'Very Light Jet (VLJ)',
    manufacturer: 'Embraer / Textron',
    typicalModels: 'Embraer Phenom 100EV, Citation M2',
    pax: 4,
    speedKnots: 390,
    rangeNM: 1178,
    minRunwayFt: 3200,
    hourlyRateUSD: 3200,
    hourlyRateINR: 265000,
    image: 'https://images.unsplash.com/photo-1583071299210-c6c113f4cb91?auto=format&fit=crop&w=1200&q=80',
    description: 'Agile 4-passenger entry jet. Designed for short domestic hops (under 2 hours) with direct operating efficiency.'
  },
  {
    id: 'light',
    name: 'Light Jet',
    manufacturer: 'Embraer / Textron',
    typicalModels: 'Embraer Phenom 300E, Citation CJ3+',
    pax: 7,
    speedKnots: 453,
    rangeNM: 2010,
    minRunwayFt: 3140,
    hourlyRateUSD: 4200,
    hourlyRateINR: 350000,
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=1200&q=80',
    description: 'The world’s best-selling business jet for 12 consecutive years. Fast, comfortable, with full enclosed lavatory and 2,000 NM range.'
  },
  {
    id: 'midsize',
    name: 'Midsize Jet',
    manufacturer: 'Textron Aviation / Hawker',
    typicalModels: 'Cessna Citation XLS Gen2, Hawker 850XP',
    pax: 8,
    speedKnots: 460,
    rangeNM: 2700,
    minRunwayFt: 3560,
    hourlyRateUSD: 5500,
    hourlyRateINR: 460000,
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1200&q=80',
    description: 'Full stand-up cabin (5.7 ft headroom) with transcontinental capability, mini-galley, and comfortable seating for up to 8 executives.'
  },
  {
    id: 'super_midsize',
    name: 'Super-Midsize Jet',
    manufacturer: 'Bombardier / Gulfstream',
    typicalModels: 'Bombardier Challenger 3500, Gulfstream G280',
    pax: 10,
    speedKnots: 482,
    rangeNM: 3400,
    minRunwayFt: 4835,
    hourlyRateUSD: 7200,
    hourlyRateINR: 600000,
    image: 'https://images.unsplash.com/photo-1519074069444-1ba4ea16e6f1?auto=format&fit=crop&w=1200&q=80',
    description: 'Coast-to-coast flagship with full berthing beds, high-speed Ka-band satellite connectivity, and true intercontinental endurance.'
  },
  {
    id: 'heavy',
    name: 'Heavy Jet',
    manufacturer: 'Dassault / Bombardier',
    typicalModels: 'Dassault Falcon 2000LXS, Challenger 650',
    pax: 14,
    speedKnots: 488,
    rangeNM: 4000,
    minRunwayFt: 4675,
    hourlyRateUSD: 9500,
    hourlyRateINR: 800000,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
    description: 'Ultra-widebody executive cabin. Includes dedicated cabin attendant, private stateroom, conference seating, and gourmet dining.'
  },
  {
    id: 'ultra_long_range',
    name: 'Ultra-Long-Range Jet',
    manufacturer: 'Gulfstream / Bombardier',
    typicalModels: 'Gulfstream G650ER, Global 7500',
    pax: 16,
    speedKnots: 516,
    rangeNM: 7700,
    minRunwayFt: 5858,
    hourlyRateUSD: 14000,
    hourlyRateINR: 1150000,
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=1200&q=80',
    description: 'The pinnacle of private aviation. Fly Dubai to New York or London to Singapore non-stop with master bedrooms and en-suite showers.'
  }
];

export function getAircraftById(id) {
  return AIRCRAFT_CATEGORIES.find(a => a.id === id) || AIRCRAFT_CATEGORIES[2];
}
