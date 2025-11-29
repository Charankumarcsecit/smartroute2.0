# SmartRouteShield - AI Route Intelligence for India

## Overview

SmartRouteShield is an AI-powered intelligent route planning application designed specifically for India. The platform provides optimal travel recommendations based on real-time traffic, weather conditions, and safety data across major Indian cities and highways. It helps users plan safe and efficient journeys while providing access to essential services like petrol pumps, hospitals, toll plazas, EV charging stations, and emergency contacts along their routes.

The application combines route optimization algorithms with AI-powered analysis to deliver personalized travel insights, fuel cost calculations, safety scores, and weather advisories for routes across India's 28 states.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and API request caching
- Tailwind CSS for utility-first styling with custom design system

**UI Component System:**
- Shadcn/ui component library (New York style variant) with Radix UI primitives
- Custom components built on top of Radix UI for accessibility and headless UI patterns
- Theme system supporting light/dark modes with CSS custom properties
- Responsive design following Material Design principles adapted for data-intensive navigation

**Design System:**
- Typography: Inter for UI/data, Outfit for headings (Google Fonts)
- Color palette: Primary orange (#e07020) for brand, neutral-based system for UI elements
- Spacing: Standardized Tailwind units (2, 4, 6, 8, 12, 16, 20, 24)
- Interactive maps using Leaflet with custom markers and polylines for route visualization

**Key Pages:**
- Dashboard: Overview with statistics, active routes, weather widgets
- Route Planner: Two-panel layout with city selectors, route comparison cards, and interactive map
- Analytics: Chart visualizations for route frequency, fuel expenditure, distance trends
- Essentials: Discovery of nearby services (petrol, hospitals, EV stations, dhabas)
- Emergency: Quick access to India-specific emergency contacts and nearby help

### Backend Architecture

**Technology Stack:**
- Node.js with Express.js for REST API server
- TypeScript for type safety across server code
- Drizzle ORM for type-safe database queries and migrations
- PostgreSQL (via Neon serverless) for persistent data storage

**API Design:**
- RESTful endpoints for routes, essential services, emergency contacts
- Route calculation using Haversine formula for distance between coordinates
- Fuel cost calculations based on vehicle type and Indian fuel prices
- AI integration with OpenAI GPT-5 for intelligent route analysis and recommendations

**Data Models:**
- Users: Authentication and user management
- Routes: Saved route information with origin/destination coordinates, distances, costs
- Route Analysis: AI-generated insights, safety scores, weather advisories
- Essential Services: Geolocated services (petrol pumps, hospitals, tolls, EV stations, dhabas)
- Emergency Contacts: India-specific emergency numbers and helplines

**Business Logic:**
- Distance calculation using Haversine formula for accurate lat/lng calculations
- Travel time estimation based on highway vs city roads (70 km/h vs 40 km/h average)
- Fuel cost calculation with vehicle-specific mileage (car: 15 km/l, bike: 45 km/l, etc.)
- Route option generation with multiple alternatives and comparison metrics
- Geolocation-based nearest city detection for weather and service recommendations

### Data Storage

**Database:**
- PostgreSQL database hosted on Neon serverless platform
- Connection pooling via `@neondatabase/serverless` with WebSocket support
- Schema managed through Drizzle ORM with TypeScript type inference

**Schema Structure:**
- Users table: Authentication credentials
- Routes table: User-saved routes with geographical coordinates, metrics
- Route Analysis table: AI-generated insights linked to routes
- Essential Services table: Geolocated points of interest with type, rating, hours
- Emergency Contacts table: National emergency numbers categorized by type

**Seeding Strategy:**
- Pre-populated emergency contacts for all of India (Police: 100, Ambulance: 108, etc.)
- Essential services seeded for major cities (Delhi, Mumbai, Bangalore, Chennai)
- Weather data mocked for Indian cities with seasonal patterns

### External Dependencies

**Third-Party Services:**

1. **OpenAI API (GPT-5)**
   - Purpose: AI-powered route analysis and travel recommendations
   - Integration: Server-side API calls for route insights based on origin, destination, weather, traffic
   - Output: JSON-formatted recommendations including safety tips, traffic levels, fuel savings, best travel times

2. **Neon Database**
   - Purpose: Serverless PostgreSQL hosting
   - Integration: Connection via `@neondatabase/serverless` package with WebSocket support
   - Configuration: Environment variable `DATABASE_URL` required

3. **Leaflet / OpenStreetMap**
   - Purpose: Interactive mapping and route visualization
   - Integration: Client-side via `react-leaflet` wrapper
   - Features: Custom markers for origin/destination/waypoints, polyline route rendering

4. **Google Fonts**
   - Purpose: Typography (Inter, Outfit)
   - Integration: Link tags in HTML head for web font loading

**Build and Development Tools:**
- ESBuild for server-side bundling with external dependency management
- Vite for client-side bundling with HMR and optimized production builds
- Replit-specific plugins for runtime error overlays and development banners

**Session and State Management:**
- Express sessions with `connect-pg-simple` for PostgreSQL-backed session store
- Client-side caching via TanStack Query with infinite stale time for static data

**India-Specific Data:**
- 40+ major Indian cities with coordinates, population, metro status
- National highways data structure (planned feature based on schema)
- Mock weather data generator for Indian cities
- Emergency contact database covering police, ambulance, fire, women's helpline, highway assistance, disaster management, child helpline, senior citizen helpline, railway services

**Environment Variables Required:**
- `DATABASE_URL`: PostgreSQL connection string (Neon)
- `OPENAI_API_KEY`: OpenAI API authentication
- `NODE_ENV`: Environment mode (development/production)