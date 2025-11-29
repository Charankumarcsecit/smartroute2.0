import { 
  users, routes, routeAnalysis, essentialServices, emergencyContacts,
  type User, type InsertUser,
  type Route, type InsertRoute,
  type RouteAnalysis, type InsertRouteAnalysis,
  type EssentialService, type InsertEssentialService,
  type EmergencyContact, type InsertEmergencyContact
} from "@shared/schema";
import { db } from "./db";
import { eq, and, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Routes
  getRoute(id: string): Promise<Route | undefined>;
  getRoutesByUser(userId: string): Promise<Route[]>;
  getAllRoutes(): Promise<Route[]>;
  createRoute(route: InsertRoute): Promise<Route>;
  
  // Route Analysis
  getRouteAnalysis(routeId: string): Promise<RouteAnalysis | undefined>;
  createRouteAnalysis(analysis: InsertRouteAnalysis): Promise<RouteAnalysis>;
  
  // Essential Services
  getEssentialServices(type?: string): Promise<EssentialService[]>;
  getEssentialServicesByCity(city: string): Promise<EssentialService[]>;
  getNearbyServices(lat: number, lng: number, radiusKm: number, type?: string): Promise<EssentialService[]>;
  createEssentialService(service: InsertEssentialService): Promise<EssentialService>;
  
  // Emergency Contacts
  getEmergencyContacts(): Promise<EmergencyContact[]>;
  getEmergencyContactsByType(type: string): Promise<EmergencyContact[]>;
  createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Routes
  async getRoute(id: string): Promise<Route | undefined> {
    const [route] = await db.select().from(routes).where(eq(routes.id, id));
    return route || undefined;
  }

  async getRoutesByUser(userId: string): Promise<Route[]> {
    return db.select().from(routes).where(eq(routes.userId, userId));
  }

  async getAllRoutes(): Promise<Route[]> {
    return db.select().from(routes).limit(100);
  }

  async createRoute(insertRoute: InsertRoute): Promise<Route> {
    const [route] = await db.insert(routes).values(insertRoute).returning();
    return route;
  }

  // Route Analysis
  async getRouteAnalysis(routeId: string): Promise<RouteAnalysis | undefined> {
    const [analysis] = await db.select().from(routeAnalysis).where(eq(routeAnalysis.routeId, routeId));
    return analysis || undefined;
  }

  async createRouteAnalysis(insertAnalysis: InsertRouteAnalysis): Promise<RouteAnalysis> {
    const [analysis] = await db.insert(routeAnalysis).values(insertAnalysis).returning();
    return analysis;
  }

  // Essential Services
  async getEssentialServices(type?: string): Promise<EssentialService[]> {
    if (type) {
      return db.select().from(essentialServices).where(eq(essentialServices.type, type));
    }
    return db.select().from(essentialServices);
  }

  async getEssentialServicesByCity(city: string): Promise<EssentialService[]> {
    return db.select().from(essentialServices).where(eq(essentialServices.city, city));
  }

  async getNearbyServices(lat: number, lng: number, radiusKm: number, type?: string): Promise<EssentialService[]> {
    // Simple bounding box query (approximate)
    const latDiff = radiusKm / 111; // 1 degree ≈ 111 km
    const lngDiff = radiusKm / (111 * Math.cos(lat * Math.PI / 180));
    
    let query = db.select().from(essentialServices)
      .where(
        and(
          sql`${essentialServices.lat} BETWEEN ${lat - latDiff} AND ${lat + latDiff}`,
          sql`${essentialServices.lng} BETWEEN ${lng - lngDiff} AND ${lng + lngDiff}`
        )
      );
    
    const results = await query;
    if (type) {
      return results.filter(s => s.type === type);
    }
    return results;
  }

  async createEssentialService(insertService: InsertEssentialService): Promise<EssentialService> {
    const [service] = await db.insert(essentialServices).values(insertService).returning();
    return service;
  }

  // Emergency Contacts
  async getEmergencyContacts(): Promise<EmergencyContact[]> {
    return db.select().from(emergencyContacts);
  }

  async getEmergencyContactsByType(type: string): Promise<EmergencyContact[]> {
    return db.select().from(emergencyContacts).where(eq(emergencyContacts.type, type));
  }

  async createEmergencyContact(insertContact: InsertEmergencyContact): Promise<EmergencyContact> {
    const [contact] = await db.insert(emergencyContacts).values(insertContact).returning();
    return contact;
  }
}

export const storage = new DatabaseStorage();
