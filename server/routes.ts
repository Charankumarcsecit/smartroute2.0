import type { Express } from "express";
import { createServer, type Server } from "http";
// import { storage } from "./storage";
import { analyzeRoute, handleVoiceQuery } from "./openai"; // Now using Google Gemini AI
import { insertRouteSchema, insertEssentialServiceSchema, insertEmergencyContactSchema } from "@shared/schema";
import { z } from "zod";
import { indianCities } from "./cities-data";
import { getRouteFromGoogleMaps, geocodeAddress, searchNearbyPlaces } from "./google-maps";
import { indianFestivals, weatherTrafficImpact, regionalEvents } from "./festival-data";
import { dhabaData, cuisineTypes, dietaryFilters } from "./dhaba-data";
import { indianLanguages, voiceCommands, travelPhrases } from "./language-data";

// Mock data for demo
const mockEmergencyContacts = [
  { id: 1, name: "Police", number: "100", type: "police", description: "For any police emergency or crime reporting", isNational: true },
  { id: 2, name: "Ambulance", number: "108", type: "ambulance", description: "Emergency medical services and ambulance", isNational: true },
  { id: 3, name: "Fire Brigade", number: "101", type: "fire", description: "Fire emergency and rescue services", isNational: true },
];

const mockEssentialServices = [
  // Delhi Services
  { id: 1, name: "Indian Oil - Delhi Ring Road", type: "petrol", lat: 28.5721, lng: 77.1850, address: "Ring Road, New Delhi", phone: "+91 11 2614 5555", rating: 4.2, isOpen: true, city: "New Delhi", state: "Delhi" },
  { id: 2, name: "AIIMS Hospital", type: "hospital", lat: 28.5672, lng: 77.2100, address: "Ansari Nagar, New Delhi", phone: "+91 11 2658 8500", rating: 4.8, isOpen: true, city: "New Delhi", state: "Delhi" },
  { id: 3, name: "Saravana Bhavan", type: "restaurant", lat: 28.6328, lng: 77.2197, address: "Connaught Place, New Delhi", phone: "+91 11 4151 4151", rating: 4.3, isOpen: true, city: "New Delhi", state: "Delhi" },
  { id: 4, name: "India Gate Cafe", type: "cafe", lat: 28.6129, lng: 77.2295, address: "India Gate, New Delhi", phone: "+91 11 2338 8888", rating: 4.0, isOpen: true, city: "New Delhi", state: "Delhi" },
  { id: 5, name: "Red Fort", type: "attraction", lat: 28.6562, lng: 77.2410, address: "Netaji Subhash Marg, New Delhi", phone: "+91 11 2327 7705", rating: 4.6, isOpen: true, city: "New Delhi", state: "Delhi" },
  { id: 6, name: "HP Petrol Pump - Lodhi Road", type: "petrol", lat: 28.5933, lng: 77.2186, address: "Lodhi Road, New Delhi", phone: "+91 11 2469 0000", rating: 4.1, isOpen: true, city: "New Delhi", state: "Delhi" },
  
  // Chennai Services
  { id: 7, name: "BPCL Petrol Pump - Anna Salai", type: "petrol", lat: 13.0569, lng: 80.2417, address: "Anna Salai, Chennai", phone: "+91 44 2852 3456", rating: 4.2, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { id: 8, name: "Indian Oil - OMR", type: "petrol", lat: 12.9121, lng: 80.2273, address: "Old Mahabalipuram Road, Chennai", phone: "+91 44 2450 1234", rating: 4.3, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { id: 9, name: "Apollo Hospital", type: "hospital", lat: 13.0358, lng: 80.2464, address: "Greams Road, Chennai", phone: "+91 44 2829 3333", rating: 4.7, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { id: 10, name: "Fortis Malar Hospital", type: "hospital", lat: 13.0605, lng: 80.2548, address: "Adyar, Chennai", phone: "+91 44 4289 2222", rating: 4.5, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { id: 11, name: "Murugan Idli Shop", type: "restaurant", lat: 13.0381, lng: 80.2572, address: "T Nagar, Chennai", phone: "+91 44 2434 5678", rating: 4.4, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { id: 12, name: "Saravana Bhavan - T Nagar", type: "restaurant", lat: 13.0418, lng: 80.2341, address: "Usman Road, Chennai", phone: "+91 44 2814 5151", rating: 4.5, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { id: 13, name: "Cafe Coffee Day - Marina", type: "cafe", lat: 13.0499, lng: 80.2825, address: "Marina Beach, Chennai", phone: "+91 44 2851 9999", rating: 4.1, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { id: 14, name: "Marina Beach", type: "attraction", lat: 13.0499, lng: 80.2825, address: "Kamarajar Salai, Chennai", phone: "+91 44 2536 0242", rating: 4.3, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { id: 15, name: "Kapaleeshwarar Temple", type: "attraction", lat: 13.0339, lng: 80.2707, address: "Mylapore, Chennai", phone: "+91 44 2464 1670", rating: 4.6, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  
  // Mumbai Services
  { id: 16, name: "BPCL - Marine Drive", type: "petrol", lat: 18.9432, lng: 72.8236, address: "Marine Drive, Mumbai", phone: "+91 22 2281 5555", rating: 4.0, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { id: 17, name: "Lilavati Hospital", type: "hospital", lat: 19.0522, lng: 72.8313, address: "Bandra West, Mumbai", phone: "+91 22 2640 0000", rating: 4.6, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { id: 18, name: "Leopold Cafe", type: "cafe", lat: 18.9220, lng: 72.8332, address: "Colaba, Mumbai", phone: "+91 22 2282 8185", rating: 4.2, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { id: 19, name: "Britannia & Co", type: "restaurant", lat: 18.9398, lng: 72.8350, address: "Ballard Estate, Mumbai", phone: "+91 22 2261 5264", rating: 4.3, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { id: 20, name: "Gateway of India", type: "attraction", lat: 18.9220, lng: 72.8347, address: "Apollo Bandar, Mumbai", phone: "+91 22 2284 1877", rating: 4.5, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  
  // Bangalore Services
  { id: 21, name: "Shell Petrol Pump - MG Road", type: "petrol", lat: 12.9753, lng: 77.6063, address: "MG Road, Bangalore", phone: "+91 80 2558 4444", rating: 4.1, isOpen: true, city: "Bangalore", state: "Karnataka" },
  { id: 22, name: "Manipal Hospital", type: "hospital", lat: 12.9899, lng: 77.5992, address: "HAL Airport Road, Bangalore", phone: "+91 80 2502 4444", rating: 4.5, isOpen: true, city: "Bangalore", state: "Karnataka" },
  { id: 23, name: "MTR - Lalbagh Road", type: "restaurant", lat: 12.9539, lng: 77.5846, address: "Lalbagh Road, Bangalore", phone: "+91 80 2222 0022", rating: 4.6, isOpen: true, city: "Bangalore", state: "Karnataka" },
  { id: 24, name: "Cubbon Park", type: "attraction", lat: 12.9763, lng: 77.5928, address: "Kasturba Road, Bangalore", phone: "+91 80 2286 4690", rating: 4.4, isOpen: true, city: "Bangalore", state: "Karnataka" },
  { id: 25, name: "Third Wave Coffee", type: "cafe", lat: 12.9352, lng: 77.6245, address: "Koramangala, Bangalore", phone: "+91 80 4125 6789", rating: 4.3, isOpen: true, city: "Bangalore", state: "Karnataka" },
  
  // Kolkata Services
  { id: 26, name: "Indian Oil - Park Street", type: "petrol", lat: 22.5543, lng: 88.3516, address: "Park Street, Kolkata", phone: "+91 33 2229 1234", rating: 4.0, isOpen: true, city: "Kolkata", state: "West Bengal" },
  { id: 27, name: "AMRI Hospital", type: "hospital", lat: 22.5355, lng: 88.3628, address: "Dhakuria, Kolkata", phone: "+91 33 6606 3800", rating: 4.4, isOpen: true, city: "Kolkata", state: "West Bengal" },
  { id: 28, name: "Peter Cat", type: "restaurant", lat: 22.5543, lng: 88.3520, address: "Park Street, Kolkata", phone: "+91 33 2229 8841", rating: 4.3, isOpen: true, city: "Kolkata", state: "West Bengal" },
  { id: 29, name: "Victoria Memorial", type: "attraction", lat: 22.5448, lng: 88.3426, address: "Queens Way, Kolkata", phone: "+91 33 2223 5142", rating: 4.7, isOpen: true, city: "Kolkata", state: "West Bengal" },
  { id: 30, name: "Flurys", type: "cafe", lat: 22.5543, lng: 88.3516, address: "Park Street, Kolkata", phone: "+91 33 2229 7664", rating: 4.4, isOpen: true, city: "Kolkata", state: "West Bengal" },
];

// Calculate distance between two coordinates using Haversine formula
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Estimate travel time based on distance
function estimateTravelTime(distanceKm: number, isHighway: boolean = true): number {
  const avgSpeed = isHighway ? 70 : 40;
  return Math.round((distanceKm / avgSpeed) * 60);
}

// Calculate fuel cost in INR
function calculateFuelCost(distanceKm: number, vehicleType: string = "car"): number {
  const fuelPrices: Record<string, { mileage: number; pricePerLiter: number }> = {
    car: { mileage: 15, pricePerLiter: 102 },
    suv: { mileage: 12, pricePerLiter: 102 },
    bike: { mileage: 45, pricePerLiter: 102 },
    truck: { mileage: 5, pricePerLiter: 90 },
  };
  
  const vehicle = fuelPrices[vehicleType] || fuelPrices.car;
  const litersNeeded = distanceKm / vehicle.mileage;
  return Math.round(litersNeeded * vehicle.pricePerLiter);
}

// Get random traffic level
function getTrafficLevel(): string {
  const levels = ['low', 'moderate', 'high'];
  return levels[Math.floor(Math.random() * levels.length)];
}

// Generate route options
function generateRouteOptions(origin: any, destination: any, vehicleType: string) {
  const directDistance = calculateDistance(origin.lat, origin.lng, destination.lat, destination.lng);
  
  return [
    {
      id: '1',
      name: 'Fastest Route via NH',
      distance: directDistance * 1.2,
      duration: estimateTravelTime(directDistance * 1.2, true),
      fuelCost: calculateFuelCost(directDistance * 1.2, vehicleType),
      tollCost: Math.round(directDistance * 0.8),
      safetyScore: 8,
      trafficLevel: 'moderate' as const,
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
      fuelCost: calculateFuelCost(directDistance * 1.5, vehicleType),
      tollCost: Math.round(directDistance * 0.3),
      safetyScore: 6,
      trafficLevel: 'low' as const,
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
      fuelCost: calculateFuelCost(directDistance * 1.35, vehicleType),
      tollCost: 0,
      safetyScore: 7,
      trafficLevel: 'moderate' as const,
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
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Route Analysis with Google Maps API
  app.post("/api/routes/analyze", async (req, res) => {
    try {
      const { origin, destination, vehicleType } = req.body;
      
      console.log('🔍 Analyze route request:', { origin: origin?.name, destination: destination?.name, vehicleType });
      
      if (!origin || !destination) {
        return res.status(400).json({ error: "Origin and destination are required" });
      }

      console.log('🌐 Fetching routes from Google Maps...');
      
      // Get real routes from Google Maps
      const googleRoutes = await getRouteFromGoogleMaps(
        { lat: origin.lat, lng: origin.lng },
        { lat: destination.lat, lng: destination.lng },
        'driving',
        true // Get alternative routes
      );

      console.log(`✅ Received ${googleRoutes.length} routes from Google Maps`);

      // Convert Google Maps routes to our format
      const routeOptions = googleRoutes.map((route, index) => {
        const distanceKm = route.distance / 1000; // Convert meters to km
        const durationMin = Math.round(route.duration / 60); // Convert seconds to minutes
        
        console.log(`📊 Route ${index + 1} - Distance: ${route.distance}m (${distanceKm.toFixed(2)}km), Duration: ${route.duration}s (${durationMin}min)`);
        
        // Calculate costs based on vehicle type
        const fuelCost = calculateFuelCost(distanceKm, vehicleType || "car");
        const tollCost = Math.round(distanceKm * 0.5); // Estimated toll
        
        // Generate route name
        let routeName = 'Via Major Roads';
        if (index === 0) routeName = 'Fastest Route';
        else if (index === 1) routeName = 'Alternative Route';
        else routeName = `Route ${index + 1}`;
        
        return {
          id: `${index + 1}`,
          name: routeName,
          distance: distanceKm,
          duration: durationMin,
          fuelCost,
          tollCost,
          safetyScore: index === 0 ? 8 : 7,
          trafficLevel: getTrafficLevel() as 'low' | 'moderate' | 'high' | 'severe',
          weatherCondition: 'Clear',
          highlights: [
            'Real-time Google Maps route',
            index === 0 ? 'Fastest path' : 'Alternative option',
            `${route.steps.length} route segments`
          ],
          warnings: [],
          waypoints: [
            { lat: origin.lat, lng: origin.lng, name: origin.name },
            ...route.steps.slice(0, 3).map(step => ({
              lat: step.end_location.lat,
              lng: step.end_location.lng,
              name: 'Waypoint'
            })),
            { lat: destination.lat, lng: destination.lng, name: destination.name },
          ],
          googlePolyline: route.polyline,
          steps: route.steps,
        };
      });

      const distance = googleRoutes[0].distance / 1000;
      const duration = Math.round(googleRoutes[0].duration / 60);

      console.log('🤖 Getting AI analysis...');
      
      // Get AI analysis
      const aiAnalysis = await analyzeRoute({
        origin,
        destination,
        vehicleType: vehicleType || "car",
        distance,
        duration,
      });

      console.log('✅ AI analysis complete');

      const result = {
        bestRoute: routeOptions[0],
        alternateRoutes: routeOptions.slice(1),
        overallRecommendation: aiAnalysis.overallRecommendation,
        safetyTips: aiAnalysis.safetyTips,
        weatherAdvisory: aiAnalysis.weatherAdvisory,
        estimatedFuelSavings: aiAnalysis.estimatedFuelSavings || 0,
        bestTimeToTravel: aiAnalysis.bestTimeToTravel,
      };

      res.json(result);
    } catch (error) {
      console.error("❌ Route analysis error:", error);
      res.status(500).json({ error: "Failed to analyze route. Please try again." });
    }
  });

  // Save a route
  app.post("/api/routes", async (req, res) => {
    try {
      const validated = insertRouteSchema.parse(req.body);
      // Mock response
      const route = { id: Date.now(), ...validated };
      res.json(route);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create route" });
    }
  });

  // Get all routes
  app.get("/api/routes", async (req, res) => {
    try {
      // Mock response
      res.json([]);
    } catch (error) {
      res.status(500).json({ error: "Failed to get routes" });
    }
  });

  // Get essential services
  app.get("/api/services", async (req, res) => {
    try {
      const { type, lat, lng, maxDistance } = req.query;
      
      console.log('📍 Services API request:', { type, lat, lng, maxDistance });
      
      if (!lat || !lng) {
        // Return mock data if no location provided
        console.log('⚠️ No location provided, returning mock data');
        return res.json(mockEssentialServices);
      }

      const userLat = parseFloat(lat as string);
      const userLng = parseFloat(lng as string);
      const maxDist = maxDistance ? parseFloat(maxDistance as string) : 100;
      const radiusMeters = Math.min(maxDist * 1000, 50000); // Max 50km for API

      console.log('🔍 Searching with:', { userLat, userLng, type, radiusMeters });

      let services: any[] = [];

      // If type is specified, fetch from Google Places API
      if (type) {
        console.log('🌐 Calling Google Places API...');
        const googlePlaces = await searchNearbyPlaces(
          { lat: userLat, lng: userLng },
          type as string,
          radiusMeters
        );
        console.log('✅ Google Places returned:', googlePlaces.length, 'results');
        
        services = googlePlaces.map((place: any) => ({
          ...place,
          distance: calculateDistance(userLat, userLng, place.lat, place.lng)
        }));
      } else {
        // If no type specified, return mock data filtered by distance
        services = mockEssentialServices
          .map(service => ({
            ...service,
            distance: calculateDistance(userLat, userLng, service.lat, service.lng)
          }))
          .filter(service => service.distance <= maxDist);
      }

      // Filter by max distance and sort by proximity
      services = services
        .filter(service => service.distance <= maxDist)
        .sort((a, b) => a.distance - b.distance);

      // If no Google results, fallback to mock data
      if (services.length === 0 && type) {
        services = mockEssentialServices
          .filter(s => s.type === type)
          .map(service => ({
            ...service,
            distance: calculateDistance(userLat, userLng, service.lat, service.lng)
          }))
          .filter(service => service.distance <= maxDist)
          .sort((a, b) => a.distance - b.distance);
      }
      
      res.json(services);
    } catch (error) {
      console.error('Services API error:', error);
      // Fallback to mock data on error
      res.json(mockEssentialServices);
    }
  });

  // Add essential service
  app.post("/api/services", async (req, res) => {
    try {
      const validated = insertEssentialServiceSchema.parse(req.body);
      // Return mock response
      res.json({ ...validated, id: Date.now() });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create service" });
    }
  });

  // Get emergency contacts
  app.get("/api/emergency", async (req, res) => {
    try {
      const { type } = req.query;

      // Mock response
      let contacts = mockEmergencyContacts;
      if (type) {
        contacts = contacts.filter(c => c.type === type);
      }
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to get emergency contacts" });
    }
  });

  // Add emergency contact
  app.post("/api/emergency", async (req, res) => {
    try {
      const validated = insertEmergencyContactSchema.parse(req.body);
      // Mock response
      const contact = { id: Date.now(), ...validated };
      res.json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create emergency contact" });
    }
  });

  // Place search endpoint - Google Maps style search
  app.get("/api/places/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      
      if (!query || query.length < 1) {
        return res.status(400).json({ error: "Query is required" });
      }

      const lowerQuery = query.toLowerCase().trim();
      
      // Calculate relevance score for sorting
      const calculateScore = (city: typeof indianCities[0], query: string): number => {
        let score = 0;
        
        // Exact match gets highest score
        if (city.name.toLowerCase() === query || city.state.toLowerCase() === query) {
          score += 1000;
        }
        
        // Prefix match (city name starts with query)
        if (city.name.toLowerCase().startsWith(query)) {
          score += 500;
        }
        
        // Prefix match (state starts with query)
        if (city.state.toLowerCase().startsWith(query)) {
          score += 300;
        }
        
        // Contains match in city name
        if (city.name.toLowerCase().includes(query)) {
          score += 100;
        }
        
        // Contains match in state name
        if (city.state.toLowerCase().includes(query)) {
          score += 50;
        }
        
        // Metro cities get a slight boost
        if (city.isMetro) {
          score += 10;
        }
        
        return score;
      };

      // Filter and score cities
      const results = indianCities
        .map(city => ({
          city,
          score: calculateScore(city, lowerQuery)
        }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 20)
        .map(({ city }) => city);

      res.json(results);
    } catch (error) {
      console.error("Place search error:", error);
      res.status(500).json({ error: "Failed to search places" });
    }
  });

  // Geocode endpoint - convert place name to coordinates
  app.get("/api/places/geocode", async (req, res) => {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        return res.status(400).json({ error: "Query is required" });
      }

      // Try Google Maps Geocoding API first
      try {
        const googleResult = await geocodeAddress(query);
        
        if (googleResult) {
          res.json({
            name: query,
            state: "India",
            lat: googleResult.lat,
            lng: googleResult.lng,
            isMetro: false,
            fullAddress: query,
          });
          return;
        }
      } catch (googleError) {
        console.log("Google Maps geocoding failed, falling back to OpenStreetMap:", googleError);
      }

      // Fallback to Nominatim API (OpenStreetMap)
      const nominatimUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)},India&format=json&limit=5&addressdetails=1`;
      
      const response = await fetch(nominatimUrl, {
        headers: {
          'User-Agent': 'IndiaInfoHub/1.0'
        }
      });

      if (!response.ok) {
        throw new Error('Geocoding API failed');
      }

      const data = await response.json();
      
      if (!data || data.length === 0) {
        return res.status(404).json({ error: "Location not found" });
      }

      // Convert to our format
      const results = data.map((item: any) => ({
        name: item.display_name.split(',')[0],
        state: item.address?.state || item.address?.county || "India",
        lat: parseFloat(item.lat),
        lng: parseFloat(item.lon),
        isMetro: false,
        fullAddress: item.display_name,
      }));

      res.json(results[0]); // Return the best match
    } catch (error) {
      console.error("Geocoding error:", error);
      res.status(500).json({ error: "Failed to geocode location" });
    }
  });

  // IP-based geolocation endpoint
  app.get("/api/location/ip", async (req, res) => {
    try {
      // Get client IP address
      const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'localhost';
      
      // For localhost/development, return Chennai as default
      if (clientIp === 'localhost' || clientIp === '127.0.0.1' || clientIp === '::1' || clientIp?.includes('127.0.0.1')) {
        return res.json({
          city: 'Chennai',
          region: 'Tamil Nadu',
          country: 'India',
          lat: 13.0827,
          lng: 80.2707,
          source: 'default'
        });
      }

      // Use ipapi.co for IP geolocation (free tier allows 30k requests/month)
      const geoResponse = await fetch(`https://ipapi.co/${clientIp}/json/`);
      
      if (!geoResponse.ok) {
        throw new Error('IP geolocation failed');
      }

      const geoData = await geoResponse.json();
      
      res.json({
        city: geoData.city || 'Unknown',
        region: geoData.region || 'Unknown',
        country: geoData.country_name || 'Unknown',
        lat: geoData.latitude || 20.5937,
        lng: geoData.longitude || 78.9629,
        source: 'ip'
      });
    } catch (error) {
      console.error("IP geolocation error:", error);
      // Return Chennai as fallback
      res.json({
        city: 'Chennai',
        region: 'Tamil Nadu',
        country: 'India',
        lat: 13.0827,
        lng: 80.2707,
        source: 'fallback'
      });
    }
  });

  // Predictive Traffic Analysis with Festival Integration
  app.get("/api/traffic/predictive", async (req, res) => {
    try {
      const { lat, lng, date } = req.query;
      
      if (!lat || !lng) {
        return res.status(400).json({ error: "Latitude and longitude required" });
      }

      const currentDate = date ? new Date(date as string) : new Date();
      const month = currentDate.getMonth() + 1;
      const day = currentDate.getDate();
      const dateString = `${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
      
      // Find nearby festivals
      const upcomingFestivals = indianFestivals.filter(festival => {
        const festivalDate = new Date(currentDate.getFullYear() + '-' + festival.date);
        const daysDiff = Math.abs((festivalDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24));
        return daysDiff <= festival.duration;
      });

      // Check regional events
      const dayOfWeek = currentDate.getDay();
      const activeEvents = regionalEvents.filter(event => {
        if (event.frequency === 'weekly') {
          return dayOfWeek === 5 || dayOfWeek === 6 || dayOfWeek === 0; // Fri, Sat, Sun
        }
        return event.frequency === 'annual';
      });

      // Calculate traffic multiplier
      let trafficMultiplier = 1.0;
      let alerts: string[] = [];
      let riskLevel: "low" | "medium" | "high" | "extreme" = "low";

      upcomingFestivals.forEach(festival => {
        if (festival.trafficImpact === 'extreme') trafficMultiplier *= 2.5;
        else if (festival.trafficImpact === 'high') trafficMultiplier *= 1.8;
        else if (festival.trafficImpact === 'medium') trafficMultiplier *= 1.3;
        
        alerts.push(`${festival.name}: Expect ${festival.trafficImpact} traffic in ${festival.crowdedAreas.join(', ')}`);
        
        if (festival.trafficImpact === 'extreme' || festival.trafficImpact === 'high') {
          riskLevel = festival.trafficImpact;
        }
      });

      activeEvents.forEach(event => {
        if (event.trafficImpact === 'extreme') trafficMultiplier *= 1.5;
        else if (event.trafficImpact === 'high') trafficMultiplier *= 1.3;
        
        alerts.push(`${event.name}: ${event.trafficImpact} traffic near ${event.affectedAreas.join(', ')}`);
      });

      res.json({
        trafficMultiplier,
        riskLevel,
        alerts,
        festivals: upcomingFestivals,
        events: activeEvents,
        recommendation: trafficMultiplier > 2.0 
          ? "Consider postponing travel or using alternate route" 
          : trafficMultiplier > 1.5 
            ? "Plan for extra travel time" 
            : "Normal traffic conditions expected"
      });
    } catch (error) {
      console.error("Predictive traffic error:", error);
      res.status(500).json({ error: "Failed to get predictive traffic data" });
    }
  });

  // Climate-Adaptive Route Planning
  app.get("/api/weather/route-analysis", async (req, res) => {
    try {
      const { originLat, originLng, destLat, destLng } = req.query;
      
      if (!originLat || !originLng || !destLat || !destLng) {
        return res.status(400).json({ error: "Origin and destination coordinates required" });
      }

      // Simulate weather conditions along route (in production, call weather API)
      const weatherConditions = [
        { location: "Origin", condition: "clear", lat: parseFloat(originLat as string), lng: parseFloat(originLng as string) },
        { location: "Midpoint", condition: "moderate-rain", lat: (parseFloat(originLat as string) + parseFloat(destLat as string)) / 2, lng: (parseFloat(originLng as string) + parseFloat(destLng as string)) / 2 },
        { location: "Destination", condition: "clear", lat: parseFloat(destLat as string), lng: parseFloat(destLng as string) }
      ];

      let totalMultiplier = 1.0;
      let maxRisk = "low" as "low" | "medium" | "high" | "extreme";
      const weatherAlerts: string[] = [];

      weatherConditions.forEach(wc => {
        const impact = weatherTrafficImpact[wc.condition];
        totalMultiplier *= impact.trafficMultiplier;
        
        // Update maxRisk if current impact is more severe
        if (impact.riskLevel === 'extreme') {
          maxRisk = 'extreme';
        } else if (impact.riskLevel === 'high' && (maxRisk === 'low' || maxRisk === 'medium')) {
          maxRisk = 'high';
        } else if (impact.riskLevel === 'medium' && maxRisk === 'low') {
          maxRisk = 'medium';
        }
        
        weatherAlerts.push(`${wc.location}: ${impact.condition} - ${impact.alerts.join(', ')}`);
      });

      res.json({
        weatherConditions,
        overallMultiplier: totalMultiplier,
        riskLevel: maxRisk,
        alerts: weatherAlerts,
        recommendation: maxRisk === 'extreme' 
          ? "⚠️ AVOID TRAVEL - Extreme weather conditions detected" 
          : maxRisk === 'high' 
            ? "⚠️ Travel with caution - Check weather updates frequently"
            : maxRisk === 'medium'
              ? "ℹ️ Moderate weather - Plan for delays"
              : "✅ Good weather conditions for travel"
      });
    } catch (error) {
      console.error("Weather route analysis error:", error);
      res.status(500).json({ error: "Failed to analyze weather conditions" });
    }
  });

  // Dhaba/Restaurant Recommendations
  app.get("/api/dhabas", async (req, res) => {
    try {
      const { lat, lng, maxDistance, cuisine, vegetarian, priceRange, minRating, trustedOnly } = req.query;
      
      let filteredDhabas = dhabaData;

      // Filter by location and distance
      if (lat && lng) {
        const userLat = parseFloat(lat as string);
        const userLng = parseFloat(lng as string);
        const maxDist = maxDistance ? parseFloat(maxDistance as string) : 100;
        
        filteredDhabas = filteredDhabas
          .map(dhaba => ({
            ...dhaba,
            distance: calculateDistance(userLat, userLng, dhaba.lat, dhaba.lng)
          }))
          .filter(dhaba => dhaba.distance <= maxDist)
          .sort((a, b) => a.distance - b.distance);
      }

      // Filter by cuisine
      if (cuisine) {
        const cuisineFilter = cuisine as string;
        filteredDhabas = filteredDhabas.filter(d => 
          d.cuisine.some(c => c.toLowerCase().includes(cuisineFilter.toLowerCase()))
        );
      }

      // Filter by vegetarian
      if (vegetarian === 'true') {
        filteredDhabas = filteredDhabas.filter(d => d.vegetarian === true);
      }

      // Filter by price range
      if (priceRange) {
        filteredDhabas = filteredDhabas.filter(d => d.priceRange === priceRange);
      }

      // Filter by minimum rating
      if (minRating) {
        const minRat = parseFloat(minRating as string);
        filteredDhabas = filteredDhabas.filter(d => d.rating >= minRat);
      }

      // Filter by trucker trusted
      if (trustedOnly === 'true') {
        filteredDhabas = filteredDhabas.filter(d => d.trustedByTruckers === true);
      }

      res.json({
        count: filteredDhabas.length,
        dhabas: filteredDhabas,
        cuisines: cuisineTypes,
        dietaryOptions: dietaryFilters
      });
    } catch (error) {
      console.error("Dhaba search error:", error);
      res.status(500).json({ error: "Failed to search dhabas" });
    }
  });

  // Get specific dhaba details
  app.get("/api/dhabas/:id", (req, res) => {
    try {
      const dhabaId = parseInt(req.params.id);
      const dhaba = dhabaData.find(d => d.id === dhabaId);
      
      if (!dhaba) {
        return res.status(404).json({ error: "Dhaba not found" });
      }

      res.json(dhaba);
    } catch (error) {
      res.status(500).json({ error: "Failed to get dhaba details" });
    }
  });

  // Multilingual Voice Assistant - Language List
  app.get("/api/voice/languages", (req, res) => {
    try {
      res.json({
        languages: indianLanguages,
        totalLanguages: indianLanguages.length
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to get languages" });
    }
  });

  // Voice Commands
  app.get("/api/voice/commands", (req, res) => {
    try {
      const { lang } = req.query;
      
      if (lang && typeof lang === 'string') {
        const translatedCommands = voiceCommands.map(cmd => ({
          command: cmd.command,
          translation: cmd.translations[lang] || cmd.translations.en,
          action: cmd.action
        }));
        
        const phrases = travelPhrases.greetings as Record<string, string>;
        const startedPhrases = travelPhrases.routeStarted as Record<string, string>;
        const trafficPhrases = travelPhrases.trafficAhead as Record<string, string>;
        
        res.json({
          language: lang,
          commands: translatedCommands,
          phrases: {
            greeting: phrases[lang] || phrases.en,
            routeStarted: startedPhrases[lang] || startedPhrases.en,
            trafficAhead: trafficPhrases[lang] || trafficPhrases.en
          }
        });
      } else {
        res.json({ voiceCommands, travelPhrases });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to get voice commands" });
    }
  });

  // Text-to-Speech endpoint (for voice assistant)
  app.post("/api/voice/speak", async (req, res) => {
    try {
      const { text, lang } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: "Text required" });
      }

      const language = indianLanguages.find(l => l.code === lang) || indianLanguages[0];
      
      // In production, integrate with a TTS service like Google Cloud TTS or AWS Polly
      // For now, return the configuration
      res.json({
        text,
        language: language.name,
        voiceCode: language.voiceCode,
        message: "Use Web Speech API or external TTS service with this voice code"
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to process speech request" });
    }
  });

  // Voice Query with AI - LLM-powered conversational assistant
  app.post("/api/voice/query", async (req, res) => {
    try {
      const { query, language } = req.body;
      
      if (!query) {
        return res.status(400).json({ error: "Query required" });
      }

      const response = await handleVoiceQuery(query, language || 'en');
      
      res.json({
        query,
        response,
        language: language || 'en',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Voice query error:", error);
      res.status(500).json({ 
        error: "Failed to process voice query",
        response: "I'm here to help you with navigation and travel information. Could you please rephrase your question?"
      });
    }
  });

  // Trip Planning endpoint
  app.post("/api/trip/plan", async (req, res) => {
    try {
      const { startPoint, destination, startDate, endDate, days, travelers, budget } = req.body;

      console.log('🎯 Trip plan request:', { startPoint, destination, days, travelers, budget });

      if (!startPoint || !destination || !days) {
        console.log('❌ Missing required fields:', { 
          hasStartPoint: !!startPoint, 
          hasDestination: !!destination, 
          hasDays: !!days 
        });
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Generate AI-powered trip plan
      const tripPlan = await generateTripPlan({
        startPoint,
        destination,
        startDate,
        endDate,
        days,
        travelers,
        budget
      });

      res.json({ tripPlan });
    } catch (error) {
      console.error("Trip planning error:", error);
      res.status(500).json({ error: "Failed to generate trip plan" });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // News API endpoints
  const GNEWS_API_KEY = "4d30158629f14501d6b1972ac0ebd065";

  // AI Recommended News (Traffic, Accidents, Travel advisories)
  app.get("/api/news/recommended", async (req, res) => {
    try {
      const { lang = 'en' } = req.query;
      
      // Fetch traffic and accident news for India
      const trafficQuery = "India traffic accident road OR highway OR expressway";
      const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(trafficQuery)}&lang=${lang}&country=in&max=10&apikey=${GNEWS_API_KEY}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('GNews API error');
      }
      
      const data = await response.json();
      
      res.json({
        articles: data.articles || [],
        totalArticles: data.totalArticles || 0
      });
    } catch (error) {
      console.error("Recommended news error:", error);
      res.status(500).json({ 
        error: "Failed to fetch recommended news",
        articles: [],
        totalArticles: 0
      });
    }
  });

  // Popular News
  app.get("/api/news/popular", async (req, res) => {
    try {
      const { lang = 'en' } = req.query;
      
      const url = `https://gnews.io/api/v4/top-headlines?lang=${lang}&country=in&max=10&apikey=${GNEWS_API_KEY}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('GNews API error');
      }
      
      const data = await response.json();
      
      res.json({
        articles: data.articles || [],
        totalArticles: data.totalArticles || 0
      });
    } catch (error) {
      console.error("Popular news error:", error);
      res.status(500).json({ 
        error: "Failed to fetch popular news",
        articles: [],
        totalArticles: 0
      });
    }
  });

  // Traffic & Accidents News
  app.get("/api/news/traffic", async (req, res) => {
    try {
      const { lang = 'en' } = req.query;
      
      const trafficQuery = "India road accident traffic jam highway crash collision";
      const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(trafficQuery)}&lang=${lang}&country=in&max=10&sortby=publishedAt&apikey=${GNEWS_API_KEY}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('GNews API error');
      }
      
      const data = await response.json();
      
      res.json({
        articles: data.articles || [],
        totalArticles: data.totalArticles || 0
      });
    } catch (error) {
      console.error("Traffic news error:", error);
      res.status(500).json({ 
        error: "Failed to fetch traffic news",
        articles: [],
        totalArticles: 0
      });
    }
  });

  return httpServer;
}

// Fetch places from Google Places API
async function fetchPlacesFromGoogle(destination: string, type: string) {
  try {
    const apiKey = "AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw";
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(type + ' in ' + destination)}&key=${apiKey}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      return data.results.slice(0, 10).map((place: any) => ({
        name: place.name,
        rating: place.rating || 4.0,
        address: place.formatted_address,
        photos: place.photos?.[0]?.photo_reference || null,
        types: place.types || [],
        priceLevel: place.price_level || 2
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching places:", error);
    return [];
  }
}

// Get distance and route information
async function getRouteInfo(origin: string, destination: string) {
  try {
    const apiKey = "AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw";
    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&key=${apiKey}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.routes && data.routes.length > 0) {
      const route = data.routes[0];
      const leg = route.legs[0];
      return {
        distance: leg.distance.text,
        duration: leg.duration.text,
        steps: leg.steps.map((step: any) => ({
          instruction: step.html_instructions.replace(/<[^>]*>/g, ''),
          distance: step.distance.text,
          duration: step.duration.text
        }))
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching route:", error);
    return null;
  }
}

// AI-powered trip planning function with Google Places integration
async function generateTripPlan(params: {
  startPoint: string;
  destination: string;
  startDate: string;
  endDate: string;
  days: number;
  travelers: number;
  budget: string;
}) {
  console.log('🚀 Starting trip plan generation...');
  
  // Fetch real data from Google Places API
  const [attractions, hotels, restaurants, routeInfo] = await Promise.all([
    fetchPlacesFromGoogle(params.destination, 'tourist attractions'),
    fetchPlacesFromGoogle(params.destination, 'hotels'),
    fetchPlacesFromGoogle(params.destination, 'restaurants'),
    getRouteInfo(params.startPoint, params.destination)
  ]);

  console.log('📍 Fetched data:', { 
    attractionsCount: attractions.length, 
    hotelsCount: hotels.length, 
    restaurantsCount: restaurants.length,
    hasRoute: !!routeInfo 
  });

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw";
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const attractionsContext = attractions.length > 0 
    ? `Real attractions in ${params.destination}: ${attractions.map((a: any) => `${a.name} (Rating: ${a.rating})`).join(', ')}`
    : '';
  
  const hotelsContext = hotels.length > 0
    ? `Real hotels in ${params.destination}: ${hotels.map((h: any) => `${h.name} (Rating: ${h.rating}, Price Level: ${h.priceLevel}/5)`).join(', ')}`
    : '';

  const restaurantsContext = restaurants.length > 0
    ? `Real restaurants in ${params.destination}: ${restaurants.map((r: any) => `${r.name} (Rating: ${r.rating})`).join(', ')}`
    : '';

  const routeContext = routeInfo
    ? `Route from ${params.startPoint} to ${params.destination}: Distance: ${routeInfo.distance}, Duration: ${routeInfo.duration}`
    : '';

  const prompt = `Create a COMPREHENSIVE and DETAILED ${params.days}-day trip plan from ${params.startPoint} to ${params.destination} for ${params.travelers} traveler(s) with a ${params.budget} budget.

REAL DATA AVAILABLE:
${attractionsContext}
${hotelsContext}
${restaurantsContext}
${routeContext}

CRITICAL REQUIREMENTS:
1. Include COMPLETE STEP-BY-STEP TRAVEL PROCESS from ${params.startPoint} to ${params.destination}
2. Provide EXACT, REALISTIC COST BREAKDOWN for everything
3. Use the REAL places provided above
4. Include detailed directions and travel steps
5. Add pre-trip preparation steps
6. Include arrival process at destination
7. Provide emergency contacts and safety information

Generate a comprehensive JSON response with the following structure:
{
  "travelProcess": {
    "preparation": [
      {
        "step": 1,
        "title": "Pre-Trip Planning",
        "tasks": ["Book tickets", "Reserve hotels", "Check weather"],
        "timeline": "2-3 weeks before",
        "cost": <number>
      }
    ],
    "journey": [
      {
        "step": 1,
        "from": "${params.startPoint}",
        "to": "${params.destination}",
        "mode": "Flight/Train/Car",
        "departureTime": "time",
        "arrivalTime": "time",
        "duration": "${routeInfo?.duration || '2-3 hours'}",
        "distance": "${routeInfo?.distance || '500 km'}",
        "cost": <number per person>,
        "bookingTips": "detailed booking instructions",
        "directions": ["Step 1: ...", "Step 2: ..."]
      }
    ],
    "arrival": [
      {
        "step": 1,
        "title": "Airport/Station to Hotel",
        "details": "complete arrival process",
        "cost": <number>,
        "tips": ["tip 1", "tip 2"]
      }
    ]
  },
  "costBreakdown": {
    "transportation": {
      "toDestination": <number>,
      "localTransport": <number>,
      "returnJourney": <number>,
      "total": <number>
    },
    "accommodation": {
      "perNight": <number>,
      "totalNights": ${params.days - 1},
      "total": <number>
    },
    "food": {
      "breakfast": <number per day>,
      "lunch": <number per day>,
      "dinner": <number per day>,
      "total": <number>
    },
    "activities": {
      "entryFees": <number>,
      "guidedTours": <number>,
      "shopping": <number>,
      "total": <number>
    },
    "miscellaneous": {
      "tips": <number>,
      "emergency": <number>,
      "total": <number>
    },
    "grandTotal": {
      "perPerson": <number>,
      "for${params.travelers}People": <number>
    }
  },
  "overview": {
    "destination": "${params.destination}",
    "duration": "${params.days} days, ${params.days - 1} nights",
    "totalDistance": "${routeInfo?.distance || 'calculating...'}",
    "travelTime": "${routeInfo?.duration || 'calculating...'}",
    "totalCost": {
      "budget": <number - total for budget category>,
      "moderate": <number - total for moderate category>,
      "luxury": <number - total for luxury category>
    },
    "bestTimeToVisit": "<season/months>",
    "weather": "<expected weather conditions>",
    "languageSpoken": "<local language>",
    "currency": "Indian Rupee (INR)",
    "timeZone": "IST (UTC+5:30)"
  },
  "itinerary": [
    {
      "day": 1,
      "date": "calculated from start date",
      "title": "Arrival Day - ${params.startPoint} to ${params.destination}",
      "activities": [
        {
          "time": "6:00 AM",
          "activity": "Departure from ${params.startPoint}",
          "location": "${params.startPoint} Airport/Station",
          "cost": <number>,
          "duration": "1 hour",
          "description": "Complete check-in process, security, boarding",
          "tips": ["Reach 2 hours early", "Keep documents ready"]
        },
        {
          "time": "Expected arrival time",
          "activity": "Arrival at ${params.destination}",
          "location": "${params.destination} Airport/Station",
          "cost": 0,
          "duration": "30 mins",
          "description": "Baggage claim, exit process"
        }
      ]
    }
  ],
  "accommodations": [
    {
      "name": "<REAL hotel name from provided list>",
      "type": "Hotel/Resort based on budget",
      "rating": <actual rating>,
      "pricePerNight": <realistic INR amount>,
      "amenities": ["specific amenities"],
      "location": "<actual location>",
      "address": "<full address>",
      "bookingLink": "how to book",
      "checkInTime": "2:00 PM",
      "checkOutTime": "11:00 AM"
    }
  ],
  "attractions": [
    {
      "name": "<REAL attraction from provided list>",
      "category": "Historical/Natural/Religious/Adventure",
      "rating": <actual rating>,
      "entryFee": <realistic INR>,
      "timings": "actual timings",
      "description": "detailed description",
      "mustVisit": true/false,
      "howToReach": "directions from city center",
      "timeNeeded": "2-3 hours",
      "bestTimeToVisit": "morning/evening",
      "photography": "allowed/not allowed",
      "guidedTour": "available/cost"
    }
  ],
  "restaurants": [
    {
      "name": "<REAL restaurant from provided list>",
      "cuisine": "specific cuisine type",
      "rating": <actual rating>,
      "avgCostFor2": <realistic INR>,
      "speciality": "<famous dishes>",
      "location": "<actual location>",
      "timings": "opening hours",
      "mustTry": ["dish 1", "dish 2"],
      "vegetarianOptions": "yes/no",
      "reservationNeeded": "yes/no"
    }
  ],
  "transportation": [
    {
      "mode": "Flight/Train/Bus/Car",
      "from": "${params.startPoint}",
      "to": "${params.destination}",
      "operator": "airline/railway name",
      "cost": <realistic per person>,
      "duration": "${routeInfo?.duration || 'calculating'}",
      "frequency": "how often available",
      "bookingProcess": "step by step booking",
      "cancellationPolicy": "policy details",
      "luggageAllowance": "details"
    }
  ],
  "localTransportation": [
    {
      "type": "Metro/Bus/Auto/Taxi",
      "coverage": "areas covered",
      "cost": <daily cost estimate>,
      "tips": "how to use, apps to download"
    }
  ],
  "emergencyInfo": {
    "police": "100",
    "ambulance": "108",
    "fire": "101",
    "touristHelpline": "1363",
    "nearestHospital": "hospital name and location",
    "nearestPoliceStation": "station details"
  },
  "tips": [
    "DETAILED practical tip 1",
    "DETAILED practical tip 2",
    "Include local customs, etiquette",
    "Safety precautions",
    "Money saving tips",
    "Best photography spots"
  ],
  "essentials": [
    {
      "category": "Documents",
      "items": ["ID proof (Aadhaar/Passport)", "Tickets", "Hotel booking confirmations", "Travel insurance"]
    },
    {
      "category": "Clothing (based on weather)",
      "items": ["specific items for season"]
    },
    {
      "category": "Health & Safety",
      "items": ["First aid", "Medicines", "Sanitizer", "Masks"]
    },
    {
      "category": "Electronics",
      "items": ["Phone charger", "Power bank", "Camera", "Adapters"]
    }
  ],
  "moneyMatters": {
    "atmAvailability": "widely available/limited",
    "cardAcceptance": "most places/limited",
    "recommendedCash": <amount in INR>,
    "tippingCulture": "explanation",
    "bargaining": "where applicable"
  }
}

MANDATORY INSTRUCTIONS:
- Use ONLY the real place names provided in the context above
- Provide EXACT cost estimates in Indian Rupees for ${params.budget} budget
- Break down ALL costs clearly (no hidden expenses)
- Include complete step-by-step journey from ${params.startPoint} to ${params.destination}
- Add specific timings, distances, and durations
- Include booking instructions for transportation and hotels
- Provide emergency contacts and safety information
- Add cultural tips and local etiquette
- Include weather-appropriate packing list
- Return ONLY valid JSON, no markdown formatting, no extra text`;

  try {
    console.log('🤖 Requesting AI to generate trip plan...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ AI response received, parsing JSON...');
    
    // Extract JSON from the response
    let jsonText = text.trim();
    
    // Remove markdown code blocks if present
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```\n?/g, '');
    }
    
    const tripPlan = JSON.parse(jsonText);
    console.log('✨ Trip plan generated successfully!');
    return tripPlan;
  } catch (error) {
    console.error("❌ AI generation error:", error);
    console.log('⚠️ Falling back to default trip plan template...');
    
    // Calculate costs based on budget
    const transportCost = params.budget === 'luxury' ? 8000 : params.budget === 'moderate' ? 5000 : 3000;
    const hotelPerNight = params.budget === 'luxury' ? 8000 : params.budget === 'moderate' ? 3500 : 1500;
    const foodPerDay = params.budget === 'luxury' ? 2000 : params.budget === 'moderate' ? 1000 : 600;
    const activitiesCost = params.budget === 'luxury' ? 3000 : params.budget === 'moderate' ? 1500 : 800;
    
    const totalCost = (transportCost * 2) + (hotelPerNight * (params.days - 1)) + (foodPerDay * params.days) + (activitiesCost * params.days);
    
    // Use real Google Places data if available
    const realAttractions = attractions.length > 0 ? attractions.map((a: any) => ({
      name: a.name,
      category: a.types[0] || "Tourist Attraction",
      rating: a.rating,
      entryFee: params.budget === 'luxury' ? 500 : params.budget === 'moderate' ? 300 : 200,
      timings: "9:00 AM - 6:00 PM",
      description: `Popular ${a.types[0] || 'tourist spot'} in ${params.destination}`,
      mustVisit: a.rating > 4.3,
      howToReach: `Located at ${a.address}`,
      timeNeeded: "2-3 hours",
      bestTimeToVisit: "Morning hours",
      photography: "Allowed",
      guidedTour: "Available, ₹500 per person"
    })) : [];

    const realHotels = hotels.length > 0 ? hotels.map((h: any) => ({
      name: h.name,
      type: h.priceLevel >= 4 ? 'Luxury Hotel' : h.priceLevel >= 3 ? 'Hotel' : 'Budget Hotel',
      rating: h.rating,
      pricePerNight: h.priceLevel * 2000,
      amenities: h.priceLevel >= 4 
        ? ["Free WiFi", "Breakfast", "Swimming Pool", "Spa", "Gym", "Room Service", "Concierge"]
        : h.priceLevel >= 3
        ? ["Free WiFi", "Breakfast", "AC", "Room Service", "Parking"]
        : ["Free WiFi", "AC", "Clean Rooms", "24/7 Reception"],
      location: h.address,
      address: h.address,
      bookingLink: "Book via MakeMyTrip, Goibibo, or direct hotel website",
      checkInTime: "2:00 PM",
      checkOutTime: "11:00 AM"
    })) : [];

    const realRestaurants = restaurants.length > 0 ? restaurants.map((r: any) => ({
      name: r.name,
      cuisine: r.types.includes('restaurant') ? 'Multi-Cuisine' : 'Local Cuisine',
      rating: r.rating,
      avgCostFor2: r.priceLevel * 800,
      speciality: "Local delicacies and regional favorites",
      location: r.address,
      timings: "11:00 AM - 11:00 PM",
      mustTry: ["Local Thali", "Regional Specialty", "Street Food"],
      vegetarianOptions: "Yes",
      reservationNeeded: r.rating > 4.5 ? "Recommended" : "No"
    })) : [];
    
    // Fallback trip plan with realistic Indian data and Google Places integration
    return {
      travelProcess: {
        preparation: [
          {
            step: 1,
            title: "Booking Transportation & Accommodation (2-3 weeks before)",
            tasks: [
              `Book ${params.budget === 'luxury' ? 'flight' : params.budget === 'moderate' ? 'train/flight' : 'train/bus'} tickets from ${params.startPoint} to ${params.destination}`,
              "Reserve hotel accommodation",
              "Purchase travel insurance",
              "Check visa requirements (if international)",
              "Get necessary vaccinations"
            ],
            timeline: "2-3 weeks before departure",
            cost: transportCost + (hotelPerNight * (params.days - 1))
          },
          {
            step: 2,
            title: "Documentation & Packing (1 week before)",
            tasks: [
              "Photocopy important documents (ID, tickets, hotel bookings)",
              "Download offline maps and travel apps",
              "Exchange currency or ensure ATM cards work",
              "Pack according to weather forecast",
              "Inform bank about travel plans"
            ],
            timeline: "1 week before departure",
            cost: 500
          },
          {
            step: 3,
            title: "Final Preparations (1 day before)",
            tasks: [
              "Reconfirm all bookings",
              "Charge all electronic devices",
              "Keep emergency contacts handy",
              "Check-in online for flight/train",
              "Pack medicines and first aid kit"
            ],
            timeline: "1 day before departure",
            cost: 0
          }
        ],
        journey: [
          {
            step: 1,
            from: params.startPoint,
            to: params.destination,
            mode: params.budget === 'luxury' ? 'Flight' : params.budget === 'moderate' ? 'Flight/Train' : 'Train/Bus',
            departureTime: "6:00 AM (recommended)",
            arrivalTime: routeInfo ? `Approximately after ${routeInfo.duration}` : "8:00 AM - 10:00 AM",
            duration: routeInfo?.duration || "2-4 hours",
            distance: routeInfo?.distance || "500-800 km",
            cost: transportCost,
            bookingTips: params.budget === 'luxury' 
              ? "Book premium airlines like Vistara, Air India Business. Use travel portals: MakeMyTrip, Cleartrip, or airline websites"
              : params.budget === 'moderate'
              ? "Book economy flights (IndiGo, SpiceJet) or AC trains (Shatabdi, Rajdhani). Book 2-3 weeks advance for best prices"
              : "Book trains (Sleeper/3AC class) via IRCTC or buses via RedBus. Book 1 month advance for confirmed tickets",
            directions: routeInfo?.steps.slice(0, 5).map((s: any, i: number) => `Step ${i + 1}: ${s.instruction} (${s.distance})`) || [
              `Reach ${params.startPoint} airport/station 2 hours before departure`,
              "Complete check-in and security procedures",
              "Board your transport on time",
              `Travel to ${params.destination}`,
              "Collect baggage and exit"
            ]
          },
          {
            step: 2,
            from: `${params.destination} Airport/Station`,
            to: "Hotel",
            mode: "Taxi/Cab",
            departureTime: "Upon arrival",
            arrivalTime: "30-45 mins after landing",
            duration: "30-45 minutes",
            distance: "10-20 km",
            cost: params.budget === 'luxury' ? 800 : params.budget === 'moderate' ? 500 : 300,
            bookingTips: "Use Uber/Ola for best rates. Pre-book cab or use prepaid taxi service at airport/station",
            directions: [
              "Exit terminal and head to taxi stand",
              "Book Uber/Ola or use prepaid taxi counter",
              "Share live location with family",
              "Confirm hotel address with driver",
              "Keep small change for tolls if any"
            ]
          }
        ],
        arrival: [
          {
            step: 1,
            title: "Hotel Check-in & Freshen Up",
            details: "Reach hotel, complete check-in formalities (ID proof required), freshen up, and get ready for exploration. Store valuables in hotel safe.",
            cost: 0,
            tips: [
              "Check-in time is usually 2:00 PM. Call ahead if arriving early",
              "Verify room amenities and report any issues immediately",
              "Ask hotel staff for local SIM card shops if needed",
              "Get a business card with hotel address in local language",
              "Inquire about breakfast timings and included meals"
            ]
          },
          {
            step: 2,
            title: "Local Orientation & Essential Shopping",
            details: "Buy local SIM card, exchange currency, buy metro/bus card, familiarize with nearby landmarks and emergency services",
            cost: 500,
            tips: [
              "Buy local SIM (Airtel/Jio/Vi) for data and calls - ₹200-300",
              "Locate nearest ATM, pharmacy, and grocery store",
              "Download local transport apps (metro, bus, auto booking)",
              "Note down emergency numbers: Police-100, Ambulance-108",
              "Ask hotel for recommended local guides or tour operators"
            ]
          },
          {
            step: 3,
            title: "First Meal & Evening Relaxation",
            details: "Have your first local meal at a recommended restaurant, take short evening walk to nearby market or attraction, plan next day's itinerary",
            cost: foodPerDay / 2,
            tips: [
              "Try local cuisine but start with mild options if not used to spices",
              "Drink only bottled or filtered water",
              "Keep hand sanitizer handy",
              "Return to hotel before dark on first day",
              "Set alarms for next day's early start"
            ]
          }
        ]
      },
      costBreakdown: {
        transportation: {
          toDestination: transportCost,
          localTransport: (params.days * 300),
          returnJourney: transportCost,
          total: (transportCost * 2) + (params.days * 300)
        },
        accommodation: {
          perNight: hotelPerNight,
          totalNights: params.days - 1,
          total: hotelPerNight * (params.days - 1)
        },
        food: {
          breakfast: foodPerDay * 0.25,
          lunch: foodPerDay * 0.35,
          dinner: foodPerDay * 0.40,
          total: foodPerDay * params.days
        },
        activities: {
          entryFees: activitiesCost * 0.4,
          guidedTours: activitiesCost * 0.4,
          shopping: activitiesCost * 0.2,
          total: activitiesCost * params.days
        },
        miscellaneous: {
          tips: 500,
          emergency: 1000,
          total: 1500
        },
        grandTotal: {
          perPerson: totalCost,
          forAllTravelers: totalCost * params.travelers
        }
      },
      overview: {
        destination: params.destination,
        duration: `${params.days} days, ${params.days - 1} nights`,
        totalDistance: routeInfo?.distance || "500-800 km",
        travelTime: routeInfo?.duration || "2-4 hours by flight, 8-12 hours by train",
        totalCost: {
          budget: totalCost * 0.8,
          moderate: totalCost,
          luxury: totalCost * 1.5
        },
        bestTimeToVisit: "October to March (Pleasant weather)",
        weather: "Pleasant weather with temperatures between 15-30°C. Light cotton clothes recommended.",
        languageSpoken: "Hindi, English, and local regional language",
        currency: "Indian Rupee (INR) - ₹1 = 100 paise",
        timeZone: "IST (UTC+5:30)"
      },
      itinerary: Array.from({ length: params.days }, (_, i) => ({
        day: i + 1,
        date: new Date(new Date(params.startDate).getTime() + i * 24 * 60 * 60 * 1000).toDateString(),
        title: i === 0 ? `Arrival Day - ${params.startPoint} to ${params.destination}` : i === params.days - 1 ? "Departure Day & Journey Back" : `Day ${i + 1}: Explore ${params.destination}`,
        activities: i === 0 ? [
          {
            time: "6:00 AM",
            activity: `Departure from ${params.startPoint}`,
            location: `${params.startPoint} Airport/Railway Station`,
            cost: 0,
            duration: "1-2 hours for check-in/boarding",
            description: "Complete check-in, security clearance, and board your transport. Reach 2 hours early for flights, 30 mins for trains.",
            tips: ["Keep all documents ready", "Have breakfast before leaving", "Carry water bottle"]
          },
          {
            time: routeInfo ? "After " + routeInfo.duration : "9:00 AM",
            activity: `Arrival at ${params.destination}`,
            location: `${params.destination} Airport/Railway Station`,
            cost: 0,
            duration: "30-45 mins for exit",
            description: "Collect baggage, complete arrival formalities, and head to taxi stand",
            tips: ["Use prepaid taxi or Uber/Ola", "Verify driver details", "Share live location"]
          },
          {
            time: "12:00 PM",
            activity: "Hotel Check-in & Lunch",
            location: "Hotel & Nearby Restaurant",
            cost: foodPerDay / 2,
            duration: "2 hours",
            description: "Check into hotel, freshen up, have lunch at a local restaurant",
            tips: ["Store valuables in hotel safe", "Ask for local recommendations", "Rest if tired from journey"]
          },
          {
            time: "3:00 PM",
            activity: "Local Market Exploration",
            location: "Main Market/Shopping Area",
            cost: 500,
            duration: "2-3 hours",
            description: "Explore local markets, buy essentials, get familiar with the area",
            tips: ["Buy local SIM card", "Try street food", "Bargain at markets"]
          },
          {
            time: "7:00 PM",
            activity: "Dinner & Evening Relaxation",
            location: "Popular Local Restaurant",
            cost: foodPerDay / 3,
            duration: "2 hours",
            description: "Enjoy local cuisine and return to hotel for rest",
            tips: ["Try local specialties", "Don't overeat on first day", "Early night for next day energy"]
          }
        ] : i === params.days - 1 ? [
          {
            time: "8:00 AM",
            activity: "Breakfast & Hotel Checkout",
            location: "Hotel",
            cost: 0,
            duration: "1-2 hours",
            description: "Have breakfast, pack bags, complete checkout formalities",
            tips: ["Check room for forgotten items", "Settle all bills", "Get hotel feedback form"]
          },
          {
            time: "11:00 AM",
            activity: "Last-minute Shopping & Lunch",
            location: "City Center",
            cost: foodPerDay / 2 + 1000,
            duration: "2-3 hours",
            description: "Buy souvenirs, have lunch, and prepare for departure",
            tips: ["Buy gifts for family/friends", "Save time for journey", "Keep bills for memories"]
          },
          {
            time: "3:00 PM",
            activity: `Departure to ${params.startPoint}`,
            location: `${params.destination} Airport/Railway Station`,
            cost: 0,
            duration: routeInfo?.duration || "2-4 hours",
            description: `Journey back to ${params.startPoint}`,
            tips: ["Reach station/airport on time", "Check baggage limits", "Keep snacks for journey"]
          }
        ] : [
          {
            time: "8:00 AM",
            activity: "Breakfast & Morning Sightseeing",
            location: realAttractions[Math.min(i - 1, realAttractions.length - 1)]?.name || `Attraction ${i}`,
            cost: activitiesCost / 2,
            duration: "3-4 hours",
            description: "Visit famous landmark, learn history, take photos",
            tips: ["Start early to avoid crowds", "Hire local guide if needed", "Wear comfortable shoes"]
          },
          {
            time: "12:30 PM",
            activity: "Lunch at Local Restaurant",
            location: realRestaurants[Math.min(i - 1, realRestaurants.length - 1)]?.name || "Popular Restaurant",
            cost: foodPerDay / 3,
            duration: "1-1.5 hours",
            description: "Enjoy authentic local cuisine",
            tips: ["Try regional specialties", "Ask for mild/spicy preference", "Drink bottled water"]
          },
          {
            time: "2:30 PM",
            activity: "Cultural/Adventure Activity",
            location: realAttractions[Math.min(i, realAttractions.length - 1)]?.name || "Cultural Center",
            cost: activitiesCost / 3,
            duration: "2-3 hours",
            description: "Participate in cultural activity or adventure sport",
            tips: ["Book in advance if needed", "Follow safety guidelines", "Capture moments"]
          },
          {
            time: "6:00 PM",
            activity: "Evening Leisure & Shopping",
            location: "Local Bazaar/Mall",
            cost: activitiesCost / 6,
            duration: "2 hours",
            description: "Shop for handicrafts, souvenirs, and local products",
            tips: ["Bargain at street markets", "Check quality before buying", "Keep small change"]
          },
          {
            time: "8:30 PM",
            activity: "Dinner & Night Walk",
            location: realRestaurants[Math.min(i, realRestaurants.length - 1)]?.name || "Evening Spot",
            cost: foodPerDay / 2.5,
            duration: "2 hours",
            description: "Dinner followed by night walk at popular evening spot",
            tips: ["Try street food safely", "Stay in well-lit areas", "Use cabs for return"]
          }
        ]
      })),
      accommodations: realHotels.length > 0 ? realHotels.slice(0, 3) : [
        {
          name: `${params.budget === 'luxury' ? 'Taj' : params.budget === 'moderate' ? 'Lemon Tree' : 'OYO'} Hotel ${params.destination}`,
          type: params.budget === 'luxury' ? 'Luxury Resort' : params.budget === 'moderate' ? 'Hotel' : 'Budget Hotel',
          rating: params.budget === 'luxury' ? 5 : params.budget === 'moderate' ? 4 : 3.5,
          pricePerNight: params.budget === 'luxury' ? 8000 : params.budget === 'moderate' ? 3500 : 1500,
          amenities: params.budget === 'luxury' 
            ? ["Free WiFi", "Breakfast Included", "Swimming Pool", "Spa", "Gym", "Room Service"]
            : params.budget === 'moderate'
            ? ["Free WiFi", "Breakfast Included", "AC", "Room Service"]
            : ["Free WiFi", "AC", "Clean Rooms"],
          location: "City Center",
          address: `Main Road, ${params.destination}`,
          bookingLink: "Book via MakeMyTrip, Goibibo, Booking.com",
          checkInTime: "2:00 PM",
          checkOutTime: "11:00 AM"
        }
      ],
      attractions: realAttractions.length > 0 ? realAttractions : [
        {
          name: `Famous Temple/Monument in ${params.destination}`,
          category: "Historical",
          rating: 4.5,
          entryFee: 200,
          timings: "6 AM - 8 PM",
          description: "A must-visit historical landmark",
          mustVisit: true,
          howToReach: "15 minutes from city center by taxi",
          timeNeeded: "2-3 hours",
          bestTimeToVisit: "Early morning or evening",
          photography: "Allowed",
          guidedTour: "Available, ₹500 per group"
        },
        {
          name: `${params.destination} Museum`,
          category: "Cultural",
          rating: 4.2,
          entryFee: 100,
          timings: "10 AM - 6 PM",
          description: "Learn about local history and culture",
          mustVisit: false,
          howToReach: "10 minutes from main market",
          timeNeeded: "1-2 hours",
          bestTimeToVisit: "Afternoon",
          photography: "Allowed with permission",
          guidedTour: "Available, ₹300 per person"
        }
      ],
      restaurants: realRestaurants.length > 0 ? realRestaurants : [
        {
          name: "Local Favorite Restaurant",
          cuisine: "Regional Indian",
          rating: 4.3,
          avgCostFor2: 1200,
          speciality: "Traditional Thali",
          location: "Main Market",
          timings: "11:00 AM - 11:00 PM",
          mustTry: ["Local Thali", "Regional Curry", "Street Snacks"],
          vegetarianOptions: "Yes",
          reservationNeeded: "No"
        },
        {
          name: "Heritage Dining",
          cuisine: "Multi-Cuisine",
          rating: 4.5,
          avgCostFor2: 2000,
          speciality: "Local Delicacies",
          location: "Heritage Area",
          timings: "12:00 PM - 11:00 PM",
          mustTry: ["Chef's Special", "Fusion Dishes"],
          vegetarianOptions: "Yes",
          reservationNeeded: "Recommended for dinner"
        }
      ],
      transportation: [
        {
          mode: params.budget === 'luxury' ? 'Flight' : params.budget === 'moderate' ? 'Flight/Train' : 'Train/Bus',
          from: params.startPoint,
          to: params.destination,
          operator: params.budget === 'luxury' ? 'Vistara/Air India' : params.budget === 'moderate' ? 'IndiGo/SpiceJet' : 'Indian Railways/State Transport',
          cost: transportCost,
          duration: routeInfo?.duration || "2-4 hours",
          frequency: params.budget === 'luxury' ? 'Multiple daily' : 'Regular services available',
          bookingProcess: "Book online via MakeMyTrip, Goibibo, or official websites. Book 2-3 weeks in advance for best prices.",
          cancellationPolicy: "Varies by operator. Check terms before booking.",
          luggageAllowance: params.budget === 'luxury' ? '30 kg check-in + 7 kg cabin' : params.budget === 'moderate' ? '15 kg check-in + 7 kg cabin' : '40 kg for trains, 20 kg for buses'
        }
      ],
      localTransportation: [
        {
          type: "Metro",
          coverage: "Major city areas and tourist spots",
          cost: 200,
          tips: "Download metro app, buy smart card for multiple journeys. AC, safe, and punctual."
        },
        {
          type: "Uber/Ola",
          coverage: "Entire city",
          cost: 300,
          tips: "Use app-based cabs for safety. Share ride details. Keep cash backup."
        },
        {
          type: "Auto Rickshaw",
          coverage: "Short distances within city",
          cost: 150,
          tips: "Always insist on meter. Bargain for fixed price if meter unavailable."
        }
      ],
      emergencyInfo: {
        police: "100",
        ambulance: "108",
        fire: "101",
        touristHelpline: "1363 (Ministry of Tourism)",
        nearestHospital: `Major hospital in ${params.destination} - Call 108 for ambulance`,
        nearestPoliceStation: `Local police station - Dial 100 for emergencies`,
        consulate: "Contact your embassy/consulate in case of passport loss or legal issues"
      },
      tips: [
        `Best time to visit ${params.destination}: October to March for pleasant weather`,
        "Always carry a photocopy of your ID and hotel address in local language",
        "Bargain at local markets - expect to pay 40-60% of initial asking price",
        "Use only bottled or filtered water. Avoid ice in drinks at street vendors",
        "Dress modestly when visiting religious sites - cover shoulders and knees",
        "Be cautious with street food initially. Choose busy, hygienic-looking stalls",
        "Keep small denominations (₹10, ₹20, ₹50 notes) for auto rickshaws and tips",
        "Download offline maps (Google Maps) before arrival",
        "Learn basic local phrases: 'Namaste' (Hello), 'Dhanyavaad' (Thank you), 'Kitna paisa?' (How much?)",
        "Best photography spots: Early morning (6-8 AM) and evening (5-7 PM) for golden light",
        "Stay in well-lit, populated areas after dark. Use registered taxis",
        "Tipping culture: 10% at restaurants, ₹20-50 for hotel staff, ₹50-100 for guides",
        "Respect local customs - remove shoes before entering temples and homes",
        "Keep emergency numbers saved: Police (100), Ambulance (108), Fire (101)",
        "Travel insurance is highly recommended - covers medical emergencies and trip cancellations"
      ],
      essentials: [
        {
          category: "Documents (Keep photocopies separately)",
          items: [
            "Government ID (Aadhaar/Passport/Driving License)",
            "Flight/Train tickets (print and digital)",
            "Hotel booking confirmations",
            "Travel insurance papers",
            "Emergency contact list",
            "Visa (if international)"
          ]
        },
        {
          category: "Clothing (Weather-appropriate for ${params.destination})",
          items: [
            "Comfortable walking shoes",
            "Light cotton clothes for day",
            "Light jacket for evenings",
            "Traditional outfit for temple visits",
            "Sunglasses and hat",
            "Raincoat/umbrella (if monsoon season)"
          ]
        },
        {
          category: "Health & Safety",
          items: [
            "First aid kit with band-aids, antiseptic",
            "Prescription medicines (carry 2x required)",
            "Hand sanitizer and wet wipes",
            "Sunscreen SPF 30+",
            "Insect repellent",
            "Face masks",
            "Motion sickness pills"
          ]
        },
        {
          category: "Electronics & Gadgets",
          items: [
            "Mobile phone with charger",
            "Power bank (10000 mAh minimum)",
            "Universal adapter/charger",
            "Camera with memory cards",
            "Headphones",
            "Portable WiFi device (optional)"
          ]
        },
        {
          category: "Money & Cards",
          items: [
            "Cash (₹10,000-20,000 in small denominations)",
            "Debit/Credit cards (inform bank)",
            "Digital wallets (Paytm, PhonePe, Google Pay)",
            "Emergency cash hidden separately"
          ]
        }
      ],
      moneyMatters: {
        atmAvailability: "Widely available in cities. ATMs at airport, railway stations, and main markets.",
        cardAcceptance: "Accepted at hotels, malls, and restaurants. Small shops prefer cash.",
        recommendedCash: totalCost * 0.4,
        tippingCulture: "10% at restaurants, ₹20-50 for hotel staff per service, ₹50-100 for tour guides per day, ₹20-30 for cab drivers on longer trips",
        bargaining: "Expected at markets and with auto rickshaws. Fixed prices at malls and branded stores. Start at 50% of quoted price."
      }
    };
  }
}

