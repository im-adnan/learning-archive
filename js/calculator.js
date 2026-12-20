/**
 * FlyHigh Dynamic Aviation Quoting Engine
 * Computes great-circle distance, airway routing factors, block hours, and tiered charter estimates.
 */
import { AIRCRAFT_CATEGORIES, getAircraftById } from './data/aircraft.js';

const EARTH_RADIUS_KM = 6371;
const KM_TO_NAUTICAL_MILES = 0.539957;

/**
 * Calculates Haversine distance between two coordinate pairs in Nautical Miles (NM).
 */
export function calculateGreatCircleDistance(lat1, lon1, lat2, lon2) {
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceKm = EARTH_RADIUS_KM * c;
  return Math.round(distanceKm * KM_TO_NAUTICAL_MILES);
}

/**
 * Estimates airport-to-airport routing distance considering ATC airway corridors.
 * Short routes typically require higher percentage routing adjustments (+10%) than long trans-oceanic routes (+5%).
 */
export function getAirwayAdjustedDistance(directNM) {
  if (directNM <= 600) return Math.round(directNM * 1.10);
  if (directNM <= 2000) return Math.round(directNM * 1.07);
  return Math.round(directNM * 1.05);
}

/**
 * Calculates flight duration and block hours (including taxi, climb, descent).
 */
export function calculateBlockTime(distanceNM, cruiseSpeedKnots) {
  // Airborne time in hours
  const airHours = distanceNM / cruiseSpeedKnots;
  // Block time addition: 0.45 hrs (approx 27 mins for taxi out/in, climb to FL410, descent)
  const blockHours = Math.max(1.0, airHours + 0.45);
  
  const totalMinutes = Math.round(blockHours * 60);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;

  return {
    blockHours: parseFloat(blockHours.toFixed(2)),
    formattedTime: `${hours}h ${mins < 10 ? '0' : ''}${mins}m`
  };
}

/**
 * Generates an itemized quote for a given route and aircraft category.
 */
export function generateFlightQuote({
  originAirport,
  destAirport,
  aircraftId = 'light',
  tripType = 'oneway', // 'oneway' | 'roundtrip'
  passengerCount = 2,
  currency = 'USD' // 'USD' | 'INR'
}) {
  if (!originAirport || !destAirport) return null;

  const directDistanceNM = calculateGreatCircleDistance(
    originAirport.lat,
    originAirport.lon,
    destAirport.lat,
    destAirport.lon
  );

  const routedDistanceNM = getAirwayAdjustedDistance(directDistanceNM);
  const aircraft = getAircraftById(aircraftId);
  const legsMultiplier = tripType === 'roundtrip' ? 2 : 1;

  const timeData = calculateBlockTime(routedDistanceNM, aircraft.speedKnots);
  const totalBlockHours = parseFloat((timeData.blockHours * legsMultiplier).toFixed(2));

  // Range & Technical Fuel Stop check
  const requiresFuelStop = routedDistanceNM > aircraft.rangeNM;
  const technicalStops = requiresFuelStop ? Math.ceil(routedDistanceNM / aircraft.rangeNM) - 1 : 0;

  // Hourly base charter cost
  const isUSD = currency === 'USD';
  const hourlyRate = isUSD ? aircraft.hourlyRateUSD : aircraft.hourlyRateINR;
  const baseFlightCost = Math.round(totalBlockHours * hourlyRate);

  // Industry Fee Benchmarks
  // 1. Fuel Surcharge (~12% buffer)
  const fuelSurcharge = Math.round(baseFlightCost * 0.12);

  // 2. FBO Ground Handling, Ramp & Landing Fees per leg
  const baseLandingFee = isUSD ? 1200 : 100000;
  const handlingCategoryWeight = {
    turboprop: 0.7,
    vlj: 0.8,
    light: 1.0,
    midsize: 1.3,
    super_midsize: 1.6,
    heavy: 2.0,
    ultra_long_range: 2.5
  };
  const categoryMultiplier = handlingCategoryWeight[aircraft.id] || 1.0;
  const landingAndFBOFees = Math.round(baseLandingFee * categoryMultiplier * (legsMultiplier + technicalStops));

  // 3. Technical stop fee if applicable
  const fuelStopFee = technicalStops * (isUSD ? 2500 : 200000);

  // 4. Passenger & Aviation Statutory Taxes (~6%)
  const subtotal = baseFlightCost + fuelSurcharge + landingAndFBOFees + fuelStopFee;
  const estimatedTaxes = Math.round(subtotal * 0.06);

  const estimatedTotal = subtotal + estimatedTaxes;

  // Estimated broker commission benchmark (typically 3-5% for our zero-capital lead-gen model)
  const estimatedBrokerCommission = Math.round(estimatedTotal * 0.04);

  return {
    origin: originAirport,
    destination: destAirport,
    directDistanceNM,
    routedDistanceNM: routedDistanceNM * legsMultiplier,
    aircraft,
    tripType,
    passengerCount,
    currency,
    singleLegBlockTime: timeData.formattedTime,
    totalBlockHours,
    requiresFuelStop,
    technicalStops,
    breakdown: {
      baseFlightCost,
      fuelSurcharge,
      landingAndFBOFees,
      fuelStopFee,
      estimatedTaxes,
      estimatedTotal,
      estimatedBrokerCommission
    }
  };
}

/**
 * Format numbers into currency strings.
 */
export function formatCurrency(amount, currency = 'USD') {
  if (currency === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}
