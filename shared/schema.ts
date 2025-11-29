import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Routes table for saved routes
export const routes = pgTable("routes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  name: text("name").notNull(),
  origin: text("origin").notNull(),
  originLat: real("origin_lat").notNull(),
  originLng: real("origin_lng").notNull(),
  destination: text("destination").notNull(),
  destLat: real("dest_lat").notNull(),
  destLng: real("dest_lng").notNull(),
  distance: real("distance").notNull(),
  duration: integer("duration").notNull(),
  fuelCost: real("fuel_cost"),
  tollCost: real("toll_cost"),
  safetyScore: integer("safety_score"),
  weatherCondition: text("weather_condition"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertRouteSchema = createInsertSchema(routes).omit({
  id: true,
  createdAt: true,
});

export type InsertRoute = z.infer<typeof insertRouteSchema>;
export type Route = typeof routes.$inferSelect;

// Route analysis results
export const routeAnalysis = pgTable("route_analysis", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  routeId: varchar("route_id").references(() => routes.id),
  trafficLevel: text("traffic_level"),
  weatherAlert: text("weather_alert"),
  safetyRating: integer("safety_rating"),
  recommendations: text("recommendations"),
  alternateRoutes: jsonb("alternate_routes"),
  analyzedAt: timestamp("analyzed_at").defaultNow(),
});

export const insertRouteAnalysisSchema = createInsertSchema(routeAnalysis).omit({
  id: true,
  analyzedAt: true,
});

export type InsertRouteAnalysis = z.infer<typeof insertRouteAnalysisSchema>;
export type RouteAnalysis = typeof routeAnalysis.$inferSelect;

// Essential services (petrol pumps, hospitals, etc.)
export const essentialServices = pgTable("essential_services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  address: text("address"),
  phone: text("phone"),
  rating: real("rating"),
  isOpen: boolean("is_open").default(true),
  city: text("city"),
  state: text("state"),
});

export const insertEssentialServiceSchema = createInsertSchema(essentialServices).omit({
  id: true,
});

export type InsertEssentialService = z.infer<typeof insertEssentialServiceSchema>;
export type EssentialService = typeof essentialServices.$inferSelect;

// Emergency contacts
export const emergencyContacts = pgTable("emergency_contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  number: text("number").notNull(),
  type: text("type").notNull(),
  description: text("description"),
  isNational: boolean("is_national").default(true),
  state: text("state"),
});

export const insertEmergencyContactSchema = createInsertSchema(emergencyContacts).omit({
  id: true,
});

export type InsertEmergencyContact = z.infer<typeof insertEmergencyContactSchema>;
export type EmergencyContact = typeof emergencyContacts.$inferSelect;

// Relations
export const routesRelations = relations(routes, ({ one, many }) => ({
  user: one(users, {
    fields: [routes.userId],
    references: [users.id],
  }),
  analysis: many(routeAnalysis),
}));

export const routeAnalysisRelations = relations(routeAnalysis, ({ one }) => ({
  route: one(routes, {
    fields: [routeAnalysis.routeId],
    references: [routes.id],
  }),
}));

// India-specific data types
export interface IndianCity {
  name: string;
  state: string;
  lat: number;
  lng: number;
  population?: number;
  isMetro?: boolean;
}

export interface NationalHighway {
  number: string;
  name: string;
  startCity: string;
  endCity: string;
  length: number;
  states: string[];
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  condition: string;
  windSpeed: number;
  isMonsoon: boolean;
  alerts: string[];
}

export interface RouteOption {
  id: string;
  name: string;
  distance: number;
  duration: number;
  fuelCost: number;
  tollCost: number;
  safetyScore: number;
  trafficLevel: 'low' | 'moderate' | 'high' | 'severe';
  weatherCondition: string;
  highlights: string[];
  warnings: string[];
  waypoints: { lat: number; lng: number; name: string }[];
}

export interface AIAnalysisResult {
  bestRoute: RouteOption;
  alternateRoutes: RouteOption[];
  overallRecommendation: string;
  safetyTips: string[];
  weatherAdvisory: string;
  estimatedFuelSavings: number;
}
