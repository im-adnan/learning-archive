/**
 * Open Aviation Airport Database
 * Curated list of major private aviation hubs, FBO terminals, and commercial relief airports worldwide.
 */
export const AIRPORTS = [
  // India & South Asia
  { iata: 'DEL', icao: 'VIDP', name: 'Indira Gandhi International (General Aviation Terminal)', city: 'New Delhi', country: 'India', lat: 28.5665, lon: 77.1031, runwayFt: 14534 },
  { iata: 'BOM', icao: 'VABB', name: 'Chhatrapati Shivaji Maharaj International (Kalina VIP Gate)', city: 'Mumbai', country: 'India', lat: 19.0896, lon: 72.8656, runwayFt: 12008 },
  { iata: 'BLR', icao: 'VOBL', name: 'Kempegowda International Airport', city: 'Bengaluru', country: 'India', lat: 13.1986, lon: 77.7066, runwayFt: 13123 },
  { iata: 'GOX', icao: 'VOGA', name: 'Manohar International Airport (Mopa VIP)', city: 'Goa', country: 'India', lat: 15.7686, lon: 73.8683, runwayFt: 11483 },
  { iata: 'GOI', icao: 'VAGO', name: 'Dabolim Airport', city: 'Goa', country: 'India', lat: 15.3808, lon: 73.8314, runwayFt: 11345 },
  { iata: 'HYD', icao: 'VOHS', name: 'Rajiv Gandhi International Airport', city: 'Hyderabad', country: 'India', lat: 17.2403, lon: 78.4294, runwayFt: 13976 },
  { iata: 'CCU', icao: 'VECC', name: 'Netaji Subhash Chandra Bose International Airport', city: 'Kolkata', country: 'India', lat: 22.6547, lon: 88.4467, runwayFt: 11909 },
  { iata: 'MAA', icao: 'VOMM', name: 'Chennai International Airport', city: 'Chennai', country: 'India', lat: 12.9941, lon: 80.1709, runwayFt: 12001 },
  { iata: 'AMD', icao: 'VAAH', name: 'Sardar Vallabhbhai Patel International Airport', city: 'Ahmedabad', country: 'India', lat: 23.0772, lon: 72.6347, runwayFt: 11500 },
  { iata: 'JAI', icao: 'VIJP', name: 'Jaipur International Airport', city: 'Jaipur', country: 'India', lat: 26.8242, lon: 75.8122, runwayFt: 11500 },
  { iata: 'UDR', icao: 'VAUD', name: 'Maharana Pratap Airport', city: 'Udaipur', country: 'India', lat: 24.6177, lon: 73.8961, runwayFt: 9000 },
  { iata: 'IXC', icao: 'VICG', name: 'Shaheed Bhagat Singh International Airport', city: 'Chandigarh', country: 'India', lat: 30.6735, lon: 76.7885, runwayFt: 10400 },
  { iata: 'ATQ', icao: 'VIAR', name: 'Sri Guru Ram Dass Jee International Airport', city: 'Amritsar', country: 'India', lat: 31.7096, lon: 74.7973, runwayFt: 12000 },
  { iata: 'COK', icao: 'VOCI', name: 'Cochin International Airport', city: 'Kochi', country: 'India', lat: 10.1556, lon: 76.3913, runwayFt: 11299 },

  // Middle East & Gulf
  { iata: 'DXB', icao: 'OMDB', name: 'Dubai International (ExecuJet / Jetex FBO)', city: 'Dubai', country: 'United Arab Emirates', lat: 25.2532, lon: 55.3657, runwayFt: 14764 },
  { iata: 'DWC', icao: 'OMDW', name: 'Al Maktoum International (VIP Aviation District)', city: 'Dubai', country: 'United Arab Emirates', lat: 24.8960, lon: 55.1614, runwayFt: 14764 },
  { iata: 'AUH', icao: 'OMAA', name: 'Zayed International Airport (Royal Jet Base)', city: 'Abu Dhabi', country: 'United Arab Emirates', lat: 24.4330, lon: 54.6511, runwayFt: 13451 },
  { iata: 'DOH', icao: 'OTHH', name: 'Hamad International (Qatar Executive Terminal)', city: 'Doha', country: 'Qatar', lat: 25.2731, lon: 51.6081, runwayFt: 15912 },
  { iata: 'RUH', icao: 'OERK', name: 'King Khalid International (Private Aviation Terminal)', city: 'Riyadh', country: 'Saudi Arabia', lat: 24.9576, lon: 46.6988, runwayFt: 13780 },
  { iata: 'JED', icao: 'OEJN', name: 'King Abdulaziz International (VIP Terminal)', city: 'Jeddah', country: 'Saudi Arabia', lat: 21.6796, lon: 39.1565, runwayFt: 13123 },
  { iata: 'MCT', icao: 'OOMS', name: 'Muscat International Airport', city: 'Muscat', country: 'Oman', lat: 23.5933, lon: 58.2844, runwayFt: 13123 },

  // Europe (Top Business Aviation Hubs)
  { iata: 'FAB', icao: 'EGLF', name: 'Farnborough Airport (Premier UK Business Hub)', city: 'London', country: 'United Kingdom', lat: 51.2758, lon: -0.7763, runwayFt: 8005 },
  { iata: 'BQH', icao: 'EGKB', name: 'London Biggin Hill Airport (Dedicated VIP Hub)', city: 'London', country: 'United Kingdom', lat: 51.3308, lon: 0.0325, runwayFt: 5971 },
  { iata: 'LTN', icao: 'EGGW', name: 'London Luton Airport (Signature Flight Support)', city: 'London', country: 'United Kingdom', lat: 51.8747, lon: -0.3683, runwayFt: 7087 },
  { iata: 'LBG', icao: 'LFPB', name: 'Paris-Le Bourget Airport (Europe\'s Busiest Private Jet Hub)', city: 'Paris', country: 'France', lat: 48.9694, lon: 2.4414, runwayFt: 9843 },
  { iata: 'NCE', icao: 'LFMN', name: 'Nice Côte d\'Azur Airport (Monaco & French Riviera Gateway)', city: 'Nice', country: 'France', lat: 43.6653, lon: 7.2150, runwayFt: 9711 },
  { iata: 'GVA', icao: 'LSGG', name: 'Geneva Airport (Private Aviation Wing)', city: 'Geneva', country: 'Switzerland', lat: 46.2381, lon: 6.1089, runwayFt: 12795 },
  { iata: 'ZRH', icao: 'LSZH', name: 'Zurich Airport (Cat Aviation Hub)', city: 'Zurich', country: 'Switzerland', lat: 47.4582, lon: 8.5555, runwayFt: 12139 },
  { iata: 'IBZ', icao: 'LEIB', name: 'Ibiza Airport (VIP Terminal)', city: 'Ibiza', country: 'Spain', lat: 38.8729, lon: 1.3731, runwayFt: 9186 },
  { iata: 'LIN', icao: 'LIML', name: 'Milan Linate Prime', city: 'Milan', country: 'Italy', lat: 45.4451, lon: 9.2767, runwayFt: 7999 },
  { iata: 'AMS', icao: 'EHAM', name: 'Amsterdam Airport Schiphol (VIP Jet Center)', city: 'Amsterdam', country: 'Netherlands', lat: 52.3105, lon: 4.7683, runwayFt: 12467 },

  // Americas
  { iata: 'TEB', icao: 'KTEB', name: 'Teterboro Airport (#1 Busiest US VIP Airport)', city: 'New York / NJ', country: 'United States', lat: 40.8501, lon: -74.0608, runwayFt: 7000 },
  { iata: 'HPN', icao: 'KHPN', name: 'Westchester County Airport', city: 'White Plains / NYC', country: 'United States', lat: 41.0669, lon: -73.7076, runwayFt: 6549 },
  { iata: 'VNY', icao: 'KVNY', name: 'Van Nuys Airport (Los Angeles VIP Hub)', city: 'Los Angeles', country: 'United States', lat: 34.2098, lon: -118.4899, runwayFt: 8001 },
  { iata: 'OPF', icao: 'KOPF', name: 'Miami Opa-Locka Executive Airport', city: 'Miami', country: 'United States', lat: 25.9070, lon: -80.2784, runwayFt: 8002 },
  { iata: 'MIA', icao: 'KMIA', name: 'Miami International Airport', city: 'Miami', country: 'United States', lat: 25.7959, lon: -80.2870, runwayFt: 13016 },
  { iata: 'LAS', icao: 'KLAS', name: 'Harry Reid International (Las Vegas Executive)', city: 'Las Vegas', country: 'United States', lat: 36.0840, lon: -115.1537, runwayFt: 14512 },
  { iata: 'ASE', icao: 'KASE', name: 'Aspen-Pitkin County Airport', city: 'Aspen', country: 'United States', lat: 39.2232, lon: -106.8689, runwayFt: 8006 },
  { iata: 'PBI', icao: 'KPBI', name: 'Palm Beach International Airport', city: 'Palm Beach', country: 'United States', lat: 26.6832, lon: -80.0956, runwayFt: 10001 },
  { iata: 'DAL', icao: 'KDAL', name: 'Dallas Love Field', city: 'Dallas', country: 'United States', lat: 32.8471, lon: -96.8518, runwayFt: 8800 },

  // Asia Pacific
  { iata: 'XSP', icao: 'WSSL', name: 'Seletar Airport (Singapore Dedicated Business Aviation)', city: 'Singapore', country: 'Singapore', lat: 1.4169, lon: 103.8677, runwayFt: 6023 },
  { iata: 'SIN', icao: 'WSSS', name: 'Singapore Changi (JetQuay CIP Terminal)', city: 'Singapore', country: 'Singapore', lat: 1.3644, lon: 103.9915, runwayFt: 13123 },
  { iata: 'HKG', icao: 'VHHH', name: 'Hong Kong International (Business Aviation Centre)', city: 'Hong Kong', country: 'Hong Kong', lat: 22.3080, lon: 113.9185, runwayFt: 12467 },
  { iata: 'HND', icao: 'RJTT', name: 'Tokyo Haneda Airport (VIP Gate)', city: 'Tokyo', country: 'Japan', lat: 35.5494, lon: 139.7798, runwayFt: 11024 },
  { iata: 'DMK', icao: 'VTBD', name: 'Don Mueang International (VIP Terminal)', city: 'Bangkok', country: 'Thailand', lat: 13.9126, lon: 100.6068, runwayFt: 12139 },
  { iata: 'DPS', icao: 'WADD', name: 'Ngurah Rai International Airport', city: 'Bali', country: 'Indonesia', lat: -8.7482, lon: 115.1672, runwayFt: 9842 },
  { iata: 'SYD', icao: 'YSSY', name: 'Sydney Kingsford Smith Airport (ExecuJet FBO)', city: 'Sydney', country: 'Australia', lat: -33.9461, lon: 151.1772, runwayFt: 12999 },
  { iata: 'MLE', icao: 'VRMM', name: 'Velana International Airport (Executive Lounge)', city: 'Male', country: 'Maldives', lat: 4.1918, lon: 73.5290, runwayFt: 10500 }
];

export function findAirport(query) {
  if (!query) return [];
  const q = query.trim().toLowerCase();
  return AIRPORTS.filter(a => 
    a.iata.toLowerCase().includes(q) ||
    a.icao.toLowerCase().includes(q) ||
    a.city.toLowerCase().includes(q) ||
    a.name.toLowerCase().includes(q) ||
    a.country.toLowerCase().includes(q)
  );
}
