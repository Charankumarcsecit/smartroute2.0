// Indian Festivals and Events Data for Predictive Traffic Analysis
export interface Festival {
  id: string;
  name: string;
  nameHindi: string;
  date: string; // Format: MM-DD or specific date
  duration: number; // days
  affectedStates: string[];
  affectedCities: string[];
  trafficImpact: "low" | "medium" | "high" | "extreme";
  crowdedAreas: string[];
  description: string;
}

export const indianFestivals: Festival[] = [
  {
    id: "diwali",
    name: "Diwali",
    nameHindi: "दीपावली",
    date: "10-24", // Changes yearly, this is approximate
    duration: 5,
    affectedStates: ["All"],
    affectedCities: ["All"],
    trafficImpact: "extreme",
    crowdedAreas: ["Markets", "Temples", "Shopping Districts", "Highways"],
    description: "Festival of Lights - Heavy traffic nationwide, especially in markets and highways"
  },
  {
    id: "holi",
    name: "Holi",
    nameHindi: "होली",
    date: "03-14",
    duration: 2,
    affectedStates: ["All"],
    affectedCities: ["All"],
    trafficImpact: "high",
    crowdedAreas: ["Public Parks", "City Centers", "Residential Areas"],
    description: "Festival of Colors - Expect road closures and heavy pedestrian traffic"
  },
  {
    id: "ganesh-chaturthi",
    name: "Ganesh Chaturthi",
    nameHindi: "गणेश चतुर्थी",
    date: "09-07",
    duration: 10,
    affectedStates: ["Maharashtra", "Karnataka", "Telangana", "Andhra Pradesh"],
    affectedCities: ["Mumbai", "Pune", "Bangalore", "Hyderabad"],
    trafficImpact: "extreme",
    crowdedAreas: ["Beaches", "Rivers", "Procession Routes", "Pandals"],
    description: "Immersion processions cause major traffic disruptions"
  },
  {
    id: "durga-puja",
    name: "Durga Puja",
    nameHindi: "दुर्गा पूजा",
    date: "10-10",
    duration: 5,
    affectedStates: ["West Bengal", "Assam", "Tripura"],
    affectedCities: ["Kolkata", "Guwahati", "Agartala"],
    trafficImpact: "extreme",
    crowdedAreas: ["Pandals", "Park Street", "Salt Lake", "CR Avenue"],
    description: "Major pandals attract huge crowds, expect severe traffic in Kolkata"
  },
  {
    id: "eid-ul-fitr",
    name: "Eid-ul-Fitr",
    nameHindi: "ईद-उल-फितर",
    date: "04-10", // Islamic calendar, varies
    duration: 3,
    affectedStates: ["All"],
    affectedCities: ["Delhi", "Mumbai", "Hyderabad", "Lucknow", "Bangalore"],
    trafficImpact: "high",
    crowdedAreas: ["Mosques", "Markets", "Old City Areas"],
    description: "Prayers and shopping create congestion near mosques and markets"
  },
  {
    id: "pongal",
    name: "Pongal",
    nameHindi: "पोंगल",
    date: "01-14",
    duration: 4,
    affectedStates: ["Tamil Nadu", "Puducherry"],
    affectedCities: ["Chennai", "Madurai", "Coimbatore", "Trichy"],
    trafficImpact: "medium",
    crowdedAreas: ["Temples", "Rural Areas", "Markets"],
    description: "Harvest festival with temple visits and rural celebrations"
  },
  {
    id: "onam",
    name: "Onam",
    nameHindi: "ओणम",
    date: "08-20",
    duration: 10,
    affectedStates: ["Kerala"],
    affectedCities: ["Thiruvananthapuram", "Kochi", "Kozhikode"],
    trafficImpact: "medium",
    crowdedAreas: ["Tourist Spots", "Boat Race Venues", "Markets"],
    description: "Kerala's harvest festival with boat races and celebrations"
  },
  {
    id: "navratri",
    name: "Navratri",
    nameHindi: "नवरात्रि",
    date: "10-03",
    duration: 9,
    affectedStates: ["Gujarat", "Maharashtra", "Rajasthan"],
    affectedCities: ["Ahmedabad", "Surat", "Mumbai", "Jaipur"],
    trafficImpact: "high",
    crowdedAreas: ["Garba Grounds", "Temples", "Event Venues"],
    description: "Nine nights of Garba and Dandiya create evening traffic congestion"
  },
  {
    id: "republic-day",
    name: "Republic Day",
    nameHindi: "गणतंत्र दिवस",
    date: "01-26",
    duration: 1,
    affectedStates: ["All"],
    affectedCities: ["Delhi", "State Capitals"],
    trafficImpact: "extreme",
    crowdedAreas: ["Rajpath Delhi", "India Gate", "State Capitals"],
    description: "Parade in Delhi causes road closures, celebrations nationwide"
  },
  {
    id: "independence-day",
    name: "Independence Day",
    nameHindi: "स्वतंत्रता दिवस",
    date: "08-15",
    duration: 1,
    affectedStates: ["All"],
    affectedCities: ["Delhi", "All Major Cities"],
    trafficImpact: "high",
    crowdedAreas: ["Red Fort Delhi", "Public Grounds", "Schools"],
    description: "National holiday with flag hoisting ceremonies and celebrations"
  }
];

// Weather-based traffic predictions
export interface WeatherCondition {
  condition: string;
  trafficMultiplier: number; // 1.0 = normal, 2.0 = double travel time
  riskLevel: "low" | "medium" | "high" | "extreme";
  alerts: string[];
}

export const weatherTrafficImpact: Record<string, WeatherCondition> = {
  "heavy-rain": {
    condition: "Heavy Rain",
    trafficMultiplier: 2.5,
    riskLevel: "high",
    alerts: ["Waterlogging expected", "Reduced visibility", "Slippery roads"]
  },
  "moderate-rain": {
    condition: "Moderate Rain",
    trafficMultiplier: 1.5,
    riskLevel: "medium",
    alerts: ["Wet roads", "Drive slowly"]
  },
  "fog": {
    condition: "Dense Fog",
    trafficMultiplier: 2.0,
    riskLevel: "high",
    alerts: ["Very low visibility", "Use fog lights", "Avoid highways if possible"]
  },
  "storm": {
    condition: "Storm/Cyclone",
    trafficMultiplier: 4.0,
    riskLevel: "extreme",
    alerts: ["Avoid travel", "Seek shelter", "Road closures likely"]
  },
  "heatwave": {
    condition: "Extreme Heat",
    trafficMultiplier: 1.2,
    riskLevel: "medium",
    alerts: ["Vehicle overheating risk", "Carry water", "Avoid midday travel"]
  },
  "clear": {
    condition: "Clear Sky",
    trafficMultiplier: 1.0,
    riskLevel: "low",
    alerts: ["Good driving conditions"]
  }
};

// Regional events that impact traffic
export interface RegionalEvent {
  id: string;
  name: string;
  type: "political" | "sports" | "cultural" | "religious";
  city: string;
  state: string;
  frequency: "weekly" | "monthly" | "annual" | "occasional";
  trafficImpact: "low" | "medium" | "high" | "extreme";
  affectedAreas: string[];
}

export const regionalEvents: RegionalEvent[] = [
  {
    id: "ipl-matches",
    name: "IPL Cricket Matches",
    type: "sports",
    city: "Multiple",
    state: "Multiple",
    frequency: "occasional",
    trafficImpact: "extreme",
    affectedAreas: ["Stadium Areas", "Metro Routes", "Nearby Highways"]
  },
  {
    id: "friday-prayers",
    name: "Friday Prayers",
    type: "religious",
    city: "All",
    state: "All",
    frequency: "weekly",
    trafficImpact: "medium",
    affectedAreas: ["Mosque Vicinities", "Old City Areas"]
  },
  {
    id: "tirupati-weekends",
    name: "Tirupati Temple Rush",
    type: "religious",
    city: "Tirupati",
    state: "Andhra Pradesh",
    frequency: "weekly",
    trafficImpact: "extreme",
    affectedAreas: ["Temple Routes", "Ghat Roads", "Parking Areas"]
  },
  {
    id: "golden-temple-weekends",
    name: "Golden Temple Visits",
    type: "religious",
    city: "Amritsar",
    state: "Punjab",
    frequency: "weekly",
    trafficImpact: "high",
    affectedAreas: ["Heritage Street", "Hall Bazaar", "Railway Station Road"]
  }
];
