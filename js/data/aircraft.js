/**
 * Private Jet Fleet & Category Pricing Matrix
 * Real-world hourly charter benchmarks, cruising speeds, ranges, and passenger capacities.
 */
export const AIRCRAFT_CATEGORIES = [
  {
    id: 'turboprop',
    name: 'Executive Turboprop',
    subtitle: 'Cost-effective short hops & regional runways',
    typicalModels: 'Pilatus PC-12 NGX, Beechcraft King Air 350i, Cessna Grand Caravan',
    pax: 8,
    speedKnots: 290,
    rangeNM: 1500,
    minRunwayFt: 2500,
    baggageCuFt: 60,
    hourlyRateUSD: 2400,
    hourlyRateINR: 200000,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80',
    description: 'Ideal for small groups traveling regional distances or landing on short, unimproved island and mountain runways inaccessible to conventional jets.'
  },
  {
    id: 'vlj',
    name: 'Very Light Jet (VLJ)',
    subtitle: 'Agile, efficient 4-seater executive transport',
    typicalModels: 'Embraer Phenom 100EV, Cessna Citation M2, HondaJet Elite II',
    pax: 4,
    speedKnots: 380,
    rangeNM: 1250,
    minRunwayFt: 3200,
    baggageCuFt: 55,
    hourlyRateUSD: 3200,
    hourlyRateINR: 265000,
    image: 'https://images.unsplash.com/photo-1519074069444-1ba4ea16e6f1?auto=format&fit=crop&w=1000&q=80',
    description: 'Perfect for business day-trips (e.g., Delhi to Jaipur, London to Paris, Miami to Bahamas) with minimal baggage and maximum speed.'
  },
  {
    id: 'light',
    name: 'Light Jet',
    subtitle: 'The best-selling category for domestic charter',
    typicalModels: 'Embraer Phenom 300E, Cessna Citation CJ3+, Nextant 400XTi',
    pax: 7,
    speedKnots: 450,
    rangeNM: 2000,
    minRunwayFt: 3400,
    baggageCuFt: 75,
    hourlyRateUSD: 4200,
    hourlyRateINR: 350000,
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=1000&q=80',
    description: 'Outstanding balance of speed, comfort, and range. Seats up to 7 passengers with enclosed lavatory and excellent speed for cross-country routes.'
  },
  {
    id: 'midsize',
    name: 'Midsize Jet',
    subtitle: 'Stand-up cabin comfort with transcontinental range',
    typicalModels: 'Cessna Citation XLS Gen2, Hawker 800XP, Learjet 60XR',
    pax: 8,
    speedKnots: 460,
    rangeNM: 2800,
    minRunwayFt: 4000,
    baggageCuFt: 90,
    hourlyRateUSD: 5500,
    hourlyRateINR: 460000,
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1000&q=80',
    description: 'Features a stand-up cabin, dedicated flight attendant (optional), refreshment galley, and non-stop range for flights like Delhi to Dubai or NYC to Dallas.'
  },
  {
    id: 'super_midsize',
    name: 'Super-Midsize Jet',
    subtitle: 'Coast-to-coast high-speed cruising with luxury amenities',
    typicalModels: 'Bombardier Challenger 350, Gulfstream G280, Citation Longitude',
    pax: 10,
    speedKnots: 480,
    rangeNM: 3500,
    minRunwayFt: 4500,
    baggageCuFt: 120,
    hourlyRateUSD: 7200,
    hourlyRateINR: 600000,
    image: 'https://images.unsplash.com/photo-1583071299210-c6c113f4cb91?auto=format&fit=crop&w=1000&q=80',
    description: 'Spacious full-berthing club seats, high-speed WiFi, full galley, and true trans-oceanic capability between continental hubs.'
  },
  {
    id: 'heavy',
    name: 'Heavy Jet',
    subtitle: 'Intercontinental VIP travel with dedicated flight attendants',
    typicalModels: 'Bombardier Challenger 650, Dassault Falcon 2000LXS, Gulfstream G450',
    pax: 14,
    speedKnots: 490,
    rangeNM: 4400,
    minRunwayFt: 5200,
    baggageCuFt: 190,
    hourlyRateUSD: 9500,
    hourlyRateINR: 800000,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80',
    description: 'Ultra-luxurious conference configurations, lie-flat sleeping beds, separate staterooms, gourmet dining, and intercontinental range.'
  },
  {
    id: 'ultra_long_range',
    name: 'Ultra-Long-Range Jet',
    subtitle: 'Global non-stop flagships (Dubai to NYC, London to Singapore)',
    typicalModels: 'Gulfstream G650ER / G700, Bombardier Global 7500, Falcon 8X',
    pax: 16,
    speedKnots: 515,
    rangeNM: 7700,
    minRunwayFt: 5800,
    baggageCuFt: 220,
    hourlyRateUSD: 14000,
    hourlyRateINR: 1150000,
    image: 'https://images.unsplash.com/photo-1519074069444-1ba4ea16e6f1?auto=format&fit=crop&w=1000&q=80',
    description: 'The pinnacle of private aviation. Fly half-way around the world non-stop with master bedroom suites, en-suite showers, and whisper-quiet cabins.'
  }
];

export function getAircraftById(id) {
  return AIRCRAFT_CATEGORIES.find(a => a.id === id) || AIRCRAFT_CATEGORIES[2]; // fallback to Light Jet
}
