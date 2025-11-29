import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeRoute } from "./openai";
import { insertRouteSchema, insertEssentialServiceSchema, insertEmergencyContactSchema } from "@shared/schema";
import { z } from "zod";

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
  
  // Route Analysis with AI
  app.post("/api/routes/analyze", async (req, res) => {
    try {
      const { origin, destination, vehicleType } = req.body;
      
      if (!origin || !destination) {
        return res.status(400).json({ error: "Origin and destination are required" });
      }

      const distance = calculateDistance(origin.lat, origin.lng, destination.lat, destination.lng);
      const duration = estimateTravelTime(distance * 1.2);

      // Get AI analysis
      const aiAnalysis = await analyzeRoute({
        origin,
        destination,
        vehicleType: vehicleType || "car",
        distance: distance * 1.2, // Account for road distance
        duration,
      });

      // Generate route options
      const routeOptions = generateRouteOptions(origin, destination, vehicleType || "car");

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
      console.error("Route analysis error:", error);
      res.status(500).json({ error: "Failed to analyze route" });
    }
  });

  // Save a route
  app.post("/api/routes", async (req, res) => {
    try {
      const validated = insertRouteSchema.parse(req.body);
      const route = await storage.createRoute(validated);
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
      const routes = await storage.getAllRoutes();
      res.json(routes);
    } catch (error) {
      res.status(500).json({ error: "Failed to get routes" });
    }
  });

  // Get essential services
  app.get("/api/services", async (req, res) => {
    try {
      const { type, city, lat, lng, radius } = req.query;
      
      if (lat && lng && radius) {
        const services = await storage.getNearbyServices(
          parseFloat(lat as string),
          parseFloat(lng as string),
          parseFloat(radius as string),
          type as string
        );
        return res.json(services);
      }
      
      if (city) {
        const services = await storage.getEssentialServicesByCity(city as string);
        return res.json(services);
      }
      
      const services = await storage.getEssentialServices(type as string);
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to get services" });
    }
  });

  // Add essential service
  app.post("/api/services", async (req, res) => {
    try {
      const validated = insertEssentialServiceSchema.parse(req.body);
      const service = await storage.createEssentialService(validated);
      res.json(service);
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
      
      if (type) {
        const contacts = await storage.getEmergencyContactsByType(type as string);
        return res.json(contacts);
      }
      
      const contacts = await storage.getEmergencyContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to get emergency contacts" });
    }
  });

  // Add emergency contact
  app.post("/api/emergency", async (req, res) => {
    try {
      const validated = insertEmergencyContactSchema.parse(req.body);
      const contact = await storage.createEmergencyContact(validated);
      res.json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create emergency contact" });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  return httpServer;
}
