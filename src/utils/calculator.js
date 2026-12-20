/**
 * FlyHigh Dynamic Aviation Quoting Engine for React
 */
import { AIRCRAFT_CATEGORIES, getAircraftById } from '../data/aircraft.js';

const EARTH_RADIUS_KM = 6371;
const KM_TO_NAUTICAL_MILES = 0.539957;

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

export function getAirwayAdjustedDistance(directNM) {
  if (directNM <= 600) return Math.round(directNM * 1.10);
  if (directNM <= 2000) return Math.round(directNM * 1.07);
  return Math.round(directNM * 1.05);
}

export function calculateBlockTime(distanceNM, cruiseSpeedKnots) {
  const airHours = distanceNM / cruiseSpeedKnots;
  const blockHours = Math.max(1.0, airHours + 0.45);
  
  const totalMinutes = Math.round(blockHours * 60);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;

  return {
    blockHours: parseFloat(blockHours.toFixed(2)),
    formattedTime: `${hours}h ${mins < 10 ? '0' : ''}${mins}m`
  };
}

export function generateFlightQuote({
  originAirport,
  destAirport,
  aircraftId = 'light',
  tripType = 'oneway',
  passengerCount = 2,
  currency = 'USD'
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

  const requiresFuelStop = routedDistanceNM > aircraft.rangeNM;
  const technicalStops = requiresFuelStop ? Math.ceil(routedDistanceNM / aircraft.rangeNM) - 1 : 0;

  const isUSD = currency === 'USD';
  const hourlyRate = isUSD ? aircraft.hourlyRateUSD : aircraft.hourlyRateINR;
  const baseFlightCost = Math.round(totalBlockHours * hourlyRate);

  const fuelSurcharge = Math.round(baseFlightCost * 0.12);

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

  const fuelStopFee = technicalStops * (isUSD ? 2500 : 200000);
  const subtotal = baseFlightCost + fuelSurcharge + landingAndFBOFees + fuelStopFee;
  const estimatedTaxes = Math.round(subtotal * 0.06);
  const estimatedTotal = subtotal + estimatedTaxes;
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
