import type { IndianCity, NationalHighway, WeatherData } from "@shared/schema";

// Major Indian Cities with coordinates
export const indianCities: IndianCity[] = [
  { name: "New Delhi", state: "Delhi", lat: 28.6139, lng: 77.2090, population: 32941000, isMetro: true },
  { name: "Mumbai", state: "Maharashtra", lat: 19.0760, lng: 72.8777, population: 21297000, isMetro: true },
  { name: "Bangalore", state: "Karnataka", lat: 12.9716, lng: 77.5946, population: 13193000, isMetro: true },
  { name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707, population: 11503000, isMetro: true },
  { name: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639, population: 15134000, isMetro: true },
  { name: "Hyderabad", state: "Telangana", lat: 17.3850, lng: 78.4867, population: 10534000, isMetro: true },
  { name: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567, population: 6987000, isMetro: true },
  { name: "Ahmedabad", state: "Gujarat", lat: 23.0225, lng: 72.5714, population: 8253000, isMetro: true },
  { name: "Jaipur", state: "Rajasthan", lat: 26.9124, lng: 75.7873, population: 3073000, isMetro: false },
  { name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462, population: 3382000, isMetro: false },
  { name: "Surat", state: "Gujarat", lat: 21.1702, lng: 72.8311, population: 6538000, isMetro: false },
  { name: "Kanpur", state: "Uttar Pradesh", lat: 26.4499, lng: 80.3319, population: 3124000, isMetro: false },
  { name: "Nagpur", state: "Maharashtra", lat: 21.1458, lng: 79.0882, population: 2893000, isMetro: false },
  { name: "Indore", state: "Madhya Pradesh", lat: 22.7196, lng: 75.8577, population: 2467000, isMetro: false },
  { name: "Thane", state: "Maharashtra", lat: 19.2183, lng: 72.9781, population: 2167000, isMetro: false },
  { name: "Bhopal", state: "Madhya Pradesh", lat: 23.2599, lng: 77.4126, population: 2064000, isMetro: false },
  { name: "Visakhapatnam", state: "Andhra Pradesh", lat: 17.6868, lng: 83.2185, population: 2035000, isMetro: false },
  { name: "Patna", state: "Bihar", lat: 25.5941, lng: 85.1376, population: 2480000, isMetro: false },
  { name: "Vadodara", state: "Gujarat", lat: 22.3072, lng: 73.1812, population: 2065000, isMetro: false },
  { name: "Ghaziabad", state: "Uttar Pradesh", lat: 28.6692, lng: 77.4538, population: 1729000, isMetro: false },
  { name: "Ludhiana", state: "Punjab", lat: 30.9010, lng: 75.8573, population: 1649000, isMetro: false },
  { name: "Agra", state: "Uttar Pradesh", lat: 27.1767, lng: 78.0081, population: 1760000, isMetro: false },
  { name: "Nashik", state: "Maharashtra", lat: 19.9975, lng: 73.7898, population: 1562000, isMetro: false },
  { name: "Faridabad", state: "Haryana", lat: 28.4089, lng: 77.3178, population: 1414000, isMetro: false },
  { name: "Meerut", state: "Uttar Pradesh", lat: 28.9845, lng: 77.7064, population: 1424000, isMetro: false },
  { name: "Rajkot", state: "Gujarat", lat: 22.3039, lng: 70.8022, population: 1390000, isMetro: false },
  { name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lng: 82.9739, population: 1201000, isMetro: false },
  { name: "Srinagar", state: "Jammu & Kashmir", lat: 34.0837, lng: 74.7973, population: 1180000, isMetro: false },
  { name: "Aurangabad", state: "Maharashtra", lat: 19.8762, lng: 75.3433, population: 1175000, isMetro: false },
  { name: "Dhanbad", state: "Jharkhand", lat: 23.7957, lng: 86.4304, population: 1161000, isMetro: false },
  { name: "Amritsar", state: "Punjab", lat: 31.6340, lng: 74.8723, population: 1132000, isMetro: false },
  { name: "Navi Mumbai", state: "Maharashtra", lat: 19.0330, lng: 73.0297, population: 1120000, isMetro: false },
  { name: "Allahabad", state: "Uttar Pradesh", lat: 25.4358, lng: 81.8463, population: 1117000, isMetro: false },
  { name: "Ranchi", state: "Jharkhand", lat: 23.3441, lng: 85.3096, population: 1073000, isMetro: false },
  { name: "Howrah", state: "West Bengal", lat: 22.5958, lng: 88.2636, population: 1072000, isMetro: false },
  { name: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lng: 76.9558, population: 1061000, isMetro: false },
  { name: "Jabalpur", state: "Madhya Pradesh", lat: 23.1815, lng: 79.9864, population: 1055000, isMetro: false },
  { name: "Gwalior", state: "Madhya Pradesh", lat: 26.2183, lng: 78.1828, population: 1054000, isMetro: false },
  { name: "Vijayawada", state: "Andhra Pradesh", lat: 16.5062, lng: 80.6480, population: 1048000, isMetro: false },
  { name: "Jodhpur", state: "Rajasthan", lat: 26.2389, lng: 73.0243, population: 1033000, isMetro: false },
  { name: "Madurai", state: "Tamil Nadu", lat: 9.9252, lng: 78.1198, population: 1017000, isMetro: false },
  { name: "Raipur", state: "Chhattisgarh", lat: 21.2514, lng: 81.6296, population: 1010000, isMetro: false },
  { name: "Kota", state: "Rajasthan", lat: 25.2138, lng: 75.8648, population: 1001000, isMetro: false },
  { name: "Chandigarh", state: "Chandigarh", lat: 30.7333, lng: 76.7794, population: 1055000, isMetro: false },
  { name: "Guwahati", state: "Assam", lat: 26.1445, lng: 91.7362, population: 968000, isMetro: false },
  { name: "Solapur", state: "Maharashtra", lat: 17.6599, lng: 75.9064, population: 951000, isMetro: false },
  { name: "Hubli-Dharwad", state: "Karnataka", lat: 15.3647, lng: 75.1240, population: 943000, isMetro: false },
  { name: "Mysore", state: "Karnataka", lat: 12.2958, lng: 76.6394, population: 920000, isMetro: false },
  { name: "Tiruchirappalli", state: "Tamil Nadu", lat: 10.7905, lng: 78.7047, population: 916000, isMetro: false },
  { name: "Bareilly", state: "Uttar Pradesh", lat: 28.3670, lng: 79.4304, population: 903000, isMetro: false },
];

// National Highways of India
export const nationalHighways: NationalHighway[] = [
  { number: "NH-44", name: "North-South Corridor", startCity: "Srinagar", endCity: "Kanyakumari", length: 4112, states: ["J&K", "Punjab", "Haryana", "Delhi", "UP", "MP", "Maharashtra", "Telangana", "AP", "Karnataka", "Tamil Nadu"] },
  { number: "NH-48", name: "Delhi-Chennai Expressway", startCity: "Delhi", endCity: "Chennai", length: 2807, states: ["Delhi", "Haryana", "Rajasthan", "Gujarat", "Maharashtra", "Karnataka", "AP", "Tamil Nadu"] },
  { number: "NH-27", name: "East-West Corridor", startCity: "Porbandar", endCity: "Silchar", length: 3633, states: ["Gujarat", "Rajasthan", "MP", "UP", "Bihar", "WB", "Assam"] },
  { number: "NH-19", name: "Grand Trunk Road", startCity: "Delhi", endCity: "Kolkata", length: 1435, states: ["Delhi", "UP", "Bihar", "Jharkhand", "WB"] },
  { number: "NH-52", name: "Sangrur-Ankola", startCity: "Sangrur", endCity: "Ankola", length: 1845, states: ["Punjab", "Haryana", "Rajasthan", "Gujarat", "Maharashtra", "Goa", "Karnataka"] },
  { number: "NH-66", name: "Mumbai-Kanyakumari Coastal", startCity: "Mumbai", endCity: "Kanyakumari", length: 1622, states: ["Maharashtra", "Goa", "Karnataka", "Kerala", "Tamil Nadu"] },
  { number: "NH-30", name: "Sitapur-Varanasi", startCity: "Sitapur", endCity: "Varanasi", length: 321, states: ["UP"] },
  { number: "NH-53", name: "Hajira-Kolkata", startCity: "Hajira", endCity: "Kolkata", length: 1949, states: ["Gujarat", "Maharashtra", "Chhattisgarh", "Odisha", "Jharkhand", "WB"] },
  { number: "NH-65", name: "Pune-Machilipatnam", startCity: "Pune", endCity: "Machilipatnam", length: 841, states: ["Maharashtra", "Karnataka", "Telangana", "AP"] },
  { number: "NH-71", name: "Jalandhar-Katra", startCity: "Jalandhar", endCity: "Katra", length: 171, states: ["Punjab", "J&K"] },
];

// Emergency contacts for India
export const emergencyNumbers = [
  { name: "Police", number: "100", type: "police", description: "For any police emergency or crime reporting", isNational: true },
  { name: "Ambulance", number: "108", type: "ambulance", description: "Emergency medical services and ambulance", isNational: true },
  { name: "Fire Brigade", number: "101", type: "fire", description: "Fire emergency and rescue services", isNational: true },
  { name: "Women Helpline", number: "1091", type: "women", description: "24x7 helpline for women in distress", isNational: true },
  { name: "Highway Helpline", number: "1033", type: "highway", description: "National Highway emergency assistance", isNational: true },
  { name: "Disaster Management", number: "1078", type: "disaster", description: "National Disaster Response Force", isNational: true },
  { name: "Child Helpline", number: "1098", type: "child", description: "Child abuse and emergency helpline", isNational: true },
  { name: "Senior Citizen Helpline", number: "14567", type: "senior", description: "Helpline for senior citizens", isNational: true },
  { name: "Road Accident Emergency", number: "1073", type: "accident", description: "Road accident emergency response", isNational: true },
  { name: "Tourist Helpline", number: "1363", type: "tourist", description: "Tourist information and assistance", isNational: true },
  { name: "Railway Enquiry", number: "139", type: "railway", description: "Indian Railways enquiry and emergency", isNational: true },
  { name: "IRCTC Customer Care", number: "14646", type: "railway", description: "IRCTC booking and support", isNational: true },
];

// Essential service types
export const serviceTypes = [
  { id: "petrol", name: "Petrol Pumps", icon: "Fuel" },
  { id: "hospital", name: "Hospitals", icon: "Hospital" },
  { id: "toll", name: "Toll Plazas", icon: "Landmark" },
  { id: "ev", name: "EV Charging", icon: "Zap" },
  { id: "dhaba", name: "Dhabas", icon: "UtensilsCrossed" },
  { id: "rest", name: "Rest Stops", icon: "Coffee" },
];

// Mock essential services data for major routes
export const mockEssentialServices = [
  // Delhi to Mumbai route essentials
  { name: "Indian Oil - Delhi Ring Road", type: "petrol", lat: 28.5721, lng: 77.1850, address: "Ring Road, New Delhi", phone: "+91 11 2614 5555", rating: 4.2, city: "New Delhi", state: "Delhi" },
  { name: "AIIMS Hospital", type: "hospital", lat: 28.5672, lng: 77.2100, address: "Ansari Nagar, New Delhi", phone: "+91 11 2658 8500", rating: 4.8, city: "New Delhi", state: "Delhi" },
  { name: "Gurugram Toll Plaza", type: "toll", lat: 28.4595, lng: 77.0266, address: "NH-48, Gurugram", phone: "+91 124 425 0000", rating: 3.9, city: "Gurugram", state: "Haryana" },
  { name: "Tata Power EV Station", type: "ev", lat: 28.4089, lng: 77.3178, address: "Sector 21, Faridabad", phone: "+91 129 428 5000", rating: 4.5, city: "Faridabad", state: "Haryana" },
  { name: "Murthal Sukhdev Dhaba", type: "dhaba", lat: 29.0271, lng: 77.0572, address: "GT Road, Murthal", phone: "+91 130 295 7777", rating: 4.6, city: "Murthal", state: "Haryana" },
  { name: "Highway Rest Area Jaipur", type: "rest", lat: 26.9124, lng: 75.7873, address: "NH-48, Jaipur Bypass", phone: "+91 141 270 0000", rating: 4.0, city: "Jaipur", state: "Rajasthan" },
  
  // More services along major highways
  { name: "HP Petrol Pump - Ahmedabad", type: "petrol", lat: 23.0225, lng: 72.5714, address: "SG Highway, Ahmedabad", phone: "+91 79 2685 5555", rating: 4.1, city: "Ahmedabad", state: "Gujarat" },
  { name: "Apollo Hospital Ahmedabad", type: "hospital", lat: 23.0469, lng: 72.5308, address: "Ashram Road, Ahmedabad", phone: "+91 79 6670 1800", rating: 4.7, city: "Ahmedabad", state: "Gujarat" },
  { name: "Vadodara Toll Plaza", type: "toll", lat: 22.3072, lng: 73.1812, address: "NH-48, Vadodara", phone: "+91 265 235 0000", rating: 3.8, city: "Vadodara", state: "Gujarat" },
  { name: "EESL EV Charging Surat", type: "ev", lat: 21.1702, lng: 72.8311, address: "Ring Road, Surat", phone: "+91 261 234 5678", rating: 4.3, city: "Surat", state: "Gujarat" },
  { name: "Highway Dhaba Vadodara", type: "dhaba", lat: 22.2728, lng: 73.2176, address: "NH-48, Near Vadodara", phone: "+91 265 234 5678", rating: 4.4, city: "Vadodara", state: "Gujarat" },
  
  // Mumbai region
  { name: "Bharat Petroleum - Mumbai", type: "petrol", lat: 19.0760, lng: 72.8777, address: "Western Express Highway, Mumbai", phone: "+91 22 2496 5555", rating: 4.3, city: "Mumbai", state: "Maharashtra" },
  { name: "Lilavati Hospital", type: "hospital", lat: 19.0509, lng: 72.8296, address: "Bandra West, Mumbai", phone: "+91 22 2675 1000", rating: 4.9, city: "Mumbai", state: "Maharashtra" },
  { name: "Dahisar Toll Plaza", type: "toll", lat: 19.2543, lng: 72.8642, address: "Western Express Highway, Mumbai", phone: "+91 22 2896 0000", rating: 3.7, city: "Mumbai", state: "Maharashtra" },
  { name: "Ather Grid Bandra", type: "ev", lat: 19.0596, lng: 72.8295, address: "Bandra Kurla Complex, Mumbai", phone: "+91 22 6262 0000", rating: 4.6, city: "Mumbai", state: "Maharashtra" },
  
  // Bangalore region
  { name: "Indian Oil - Bangalore", type: "petrol", lat: 12.9716, lng: 77.5946, address: "MG Road, Bangalore", phone: "+91 80 2558 5555", rating: 4.2, city: "Bangalore", state: "Karnataka" },
  { name: "Manipal Hospital", type: "hospital", lat: 12.9636, lng: 77.5959, address: "HAL Airport Road, Bangalore", phone: "+91 80 2502 4444", rating: 4.8, city: "Bangalore", state: "Karnataka" },
  { name: "Electronic City Toll", type: "toll", lat: 12.8458, lng: 77.6619, address: "NICE Road, Bangalore", phone: "+91 80 2852 0000", rating: 4.0, city: "Bangalore", state: "Karnataka" },
  { name: "Bounce Infinity Station", type: "ev", lat: 12.9279, lng: 77.6271, address: "Koramangala, Bangalore", phone: "+91 80 4648 0000", rating: 4.4, city: "Bangalore", state: "Karnataka" },
  
  // Chennai region  
  { name: "Shell Petrol Pump Chennai", type: "petrol", lat: 13.0827, lng: 80.2707, address: "Anna Salai, Chennai", phone: "+91 44 2852 5555", rating: 4.4, city: "Chennai", state: "Tamil Nadu" },
  { name: "Apollo Hospital Chennai", type: "hospital", lat: 13.0631, lng: 80.2340, address: "Greams Road, Chennai", phone: "+91 44 2829 3333", rating: 4.9, city: "Chennai", state: "Tamil Nadu" },
  { name: "Vandalur Toll Plaza", type: "toll", lat: 12.8871, lng: 80.0817, address: "NH-45, Vandalur", phone: "+91 44 2275 0000", rating: 3.6, city: "Chennai", state: "Tamil Nadu" },
  
  // Hyderabad region
  { name: "Reliance Petrol Hyderabad", type: "petrol", lat: 17.3850, lng: 78.4867, address: "HITEC City, Hyderabad", phone: "+91 40 2356 5555", rating: 4.1, city: "Hyderabad", state: "Telangana" },
  { name: "KIMS Hospital", type: "hospital", lat: 17.4156, lng: 78.4347, address: "Secunderabad, Hyderabad", phone: "+91 40 4488 5000", rating: 4.7, city: "Hyderabad", state: "Telangana" },
  { name: "ORR Toll Plaza", type: "toll", lat: 17.4239, lng: 78.3294, address: "Outer Ring Road, Hyderabad", phone: "+91 40 2378 0000", rating: 4.1, city: "Hyderabad", state: "Telangana" },
  
  // Kolkata region
  { name: "BPCL Kolkata", type: "petrol", lat: 22.5726, lng: 88.3639, address: "Park Street, Kolkata", phone: "+91 33 2229 5555", rating: 4.0, city: "Kolkata", state: "West Bengal" },
  { name: "AMRI Hospital Kolkata", type: "hospital", lat: 22.5284, lng: 88.3624, address: "Dhakuria, Kolkata", phone: "+91 33 6606 3800", rating: 4.6, city: "Kolkata", state: "West Bengal" },
  { name: "Dankuni Toll Plaza", type: "toll", lat: 22.6867, lng: 88.2898, address: "NH-19, Dankuni", phone: "+91 33 2654 0000", rating: 3.5, city: "Kolkata", state: "West Bengal" },
];

// Weather conditions for Indian regions
export const getWeatherForCity = (cityName: string): WeatherData => {
  const now = new Date();
  const month = now.getMonth();
  const isMonsoonSeason = month >= 5 && month <= 9;
  
  const baseConditions: Record<string, Partial<WeatherData>> = {
    "New Delhi": { temperature: 32, humidity: 65, condition: "Partly Cloudy", windSpeed: 12 },
    "Mumbai": { temperature: 29, humidity: 85, condition: "Humid", windSpeed: 18 },
    "Bangalore": { temperature: 26, humidity: 70, condition: "Pleasant", windSpeed: 10 },
    "Chennai": { temperature: 33, humidity: 78, condition: "Hot & Humid", windSpeed: 15 },
    "Kolkata": { temperature: 31, humidity: 80, condition: "Humid", windSpeed: 14 },
    "Hyderabad": { temperature: 30, humidity: 60, condition: "Warm", windSpeed: 11 },
    "Pune": { temperature: 27, humidity: 55, condition: "Pleasant", windSpeed: 13 },
    "Ahmedabad": { temperature: 35, humidity: 45, condition: "Hot & Dry", windSpeed: 16 },
    "Jaipur": { temperature: 36, humidity: 35, condition: "Hot & Dry", windSpeed: 20 },
    "Lucknow": { temperature: 33, humidity: 70, condition: "Warm & Humid", windSpeed: 9 },
  };
  
  const cityWeather = baseConditions[cityName] || baseConditions["New Delhi"];
  
  const alerts: string[] = [];
  if (isMonsoonSeason) {
    alerts.push("Monsoon season - expect heavy rainfall");
    if (cityWeather.humidity && cityWeather.humidity > 75) {
      alerts.push("High humidity - drive carefully");
    }
  }
  if (cityWeather.temperature && cityWeather.temperature > 35) {
    alerts.push("Heat advisory - stay hydrated");
  }
  if (cityWeather.windSpeed && cityWeather.windSpeed > 18) {
    alerts.push("Strong winds expected");
  }
  
  return {
    temperature: cityWeather.temperature || 30,
    humidity: cityWeather.humidity || 60,
    condition: cityWeather.condition || "Clear",
    windSpeed: cityWeather.windSpeed || 10,
    isMonsoon: isMonsoonSeason,
    alerts,
  };
};

// Calculate distance between two coordinates using Haversine formula
export const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Estimate travel time based on distance and road type
export const estimateTravelTime = (distanceKm: number, isHighway: boolean = true): number => {
  const avgSpeed = isHighway ? 70 : 40; // km/h
  return Math.round((distanceKm / avgSpeed) * 60); // returns minutes
};

// Calculate fuel cost in INR
export const calculateFuelCost = (distanceKm: number, vehicleType: string = "car"): number => {
  const fuelPrices: Record<string, { mileage: number; pricePerLiter: number }> = {
    car: { mileage: 15, pricePerLiter: 102 }, // km per liter, price in INR
    suv: { mileage: 12, pricePerLiter: 102 },
    bike: { mileage: 45, pricePerLiter: 102 },
    truck: { mileage: 5, pricePerLiter: 90 }, // diesel
  };
  
  const vehicle = fuelPrices[vehicleType] || fuelPrices.car;
  const litersNeeded = distanceKm / vehicle.mileage;
  return Math.round(litersNeeded * vehicle.pricePerLiter);
};

// Format currency in Indian style
export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format distance in km
export const formatDistance = (km: number): string => {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
};

// Format duration in hours and minutes
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

// Get traffic level based on time
export const getTrafficLevel = (hour?: number): 'low' | 'moderate' | 'high' | 'severe' => {
  const currentHour = hour ?? new Date().getHours();
  if (currentHour >= 8 && currentHour <= 10) return 'high';
  if (currentHour >= 17 && currentHour <= 20) return 'severe';
  if (currentHour >= 11 && currentHour <= 16) return 'moderate';
  return 'low';
};

// Get traffic color
export const getTrafficColor = (level: string): string => {
  switch (level) {
    case 'low': return 'text-green-500';
    case 'moderate': return 'text-yellow-500';
    case 'high': return 'text-orange-500';
    case 'severe': return 'text-red-500';
    default: return 'text-gray-500';
  }
};

// Generate mock route options
export const generateRouteOptions = (origin: IndianCity, destination: IndianCity): any[] => {
  const directDistance = calculateDistance(origin.lat, origin.lng, destination.lat, destination.lng);
  
  return [
    {
      id: '1',
      name: 'Fastest Route via NH',
      distance: directDistance * 1.2,
      duration: estimateTravelTime(directDistance * 1.2, true),
      fuelCost: calculateFuelCost(directDistance * 1.2),
      tollCost: Math.round(directDistance * 0.8),
      safetyScore: 8,
      trafficLevel: getTrafficLevel(),
      weatherCondition: 'Clear',
      highlights: ['National Highway', 'Well-maintained roads', 'Regular patrol'],
      warnings: ['Heavy traffic expected near cities', 'Speed limit zones ahead'],
      waypoints: [
        { lat: origin.lat, lng: origin.lng, name: origin.name },
        { lat: (origin.lat + destination.lat) / 2, lng: (origin.lng + destination.lng) / 2, name: 'Midpoint' },
        { lat: destination.lat, lng: destination.lng, name: destination.name },
      ],
    },
    {
      id: '2',
      name: 'Scenic Route',
      distance: directDistance * 1.5,
      duration: estimateTravelTime(directDistance * 1.5, false),
      fuelCost: calculateFuelCost(directDistance * 1.5),
      tollCost: Math.round(directDistance * 0.3),
      safetyScore: 6,
      trafficLevel: 'low',
      weatherCondition: 'Partly Cloudy',
      highlights: ['Beautiful countryside views', 'Local eateries', 'Less traffic'],
      warnings: ['Road quality varies', 'Limited fuel stations'],
      waypoints: [
        { lat: origin.lat, lng: origin.lng, name: origin.name },
        { lat: origin.lat + 0.5, lng: origin.lng + 0.3, name: 'Scenic Point 1' },
        { lat: destination.lat - 0.3, lng: destination.lng - 0.2, name: 'Scenic Point 2' },
        { lat: destination.lat, lng: destination.lng, name: destination.name },
      ],
    },
    {
      id: '3',
      name: 'Economical Route',
      distance: directDistance * 1.35,
      duration: estimateTravelTime(directDistance * 1.35, true),
      fuelCost: calculateFuelCost(directDistance * 1.35),
      tollCost: 0,
      safetyScore: 7,
      trafficLevel: 'moderate',
      weatherCondition: 'Clear',
      highlights: ['No toll charges', 'State highways', 'Good road connectivity'],
      warnings: ['Slightly longer duration', 'Mixed road conditions'],
      waypoints: [
        { lat: origin.lat, lng: origin.lng, name: origin.name },
        { lat: (origin.lat + destination.lat) / 2 + 0.2, lng: (origin.lng + destination.lng) / 2 - 0.1, name: 'Alternative Midpoint' },
        { lat: destination.lat, lng: destination.lng, name: destination.name },
      ],
    },
  ];
};

// India map center coordinates
export const INDIA_CENTER = { lat: 20.5937, lng: 78.9629 };
export const INDIA_BOUNDS = {
  north: 35.5,
  south: 6.5,
  east: 97.5,
  west: 68.0,
};
