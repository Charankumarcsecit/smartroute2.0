# SmartRouteShield Design Guidelines - India Edition

## Design Approach
**System-Based Approach** using Material Design principles adapted for data-intensive navigation applications. Reference Google Maps and Uber's information architecture for familiar patterns Indian users expect from location-based services.

## Typography System
- **Primary Font**: Inter (weights: 400, 500, 600, 700) for UI and data
- **Display Font**: Outfit (weights: 600, 700) for headings and hero sections
- **Hierarchy**:
  - Hero/Landing: text-5xl to text-6xl (Outfit)
  - Section Headers: text-3xl to text-4xl (Outfit)
  - Dashboard Cards: text-xl to text-2xl
  - Body/Data: text-base to text-lg
  - Labels/Captions: text-sm to text-xs

## Layout & Spacing System
**Tailwind Units**: Standardize on 2, 4, 6, 8, 12, 16, 20, 24 for consistency
- Card padding: p-6 to p-8
- Section spacing: py-12 to py-20 (desktop), py-8 to py-12 (mobile)
- Grid gaps: gap-4 to gap-6
- Map container: Full height minus header (h-[calc(100vh-4rem)])

## Page-Specific Layouts

### Landing Page
- **Hero Section** (h-screen): Split layout with headline + CTA on left (w-1/2), animated India map visualization on right showing major routes
- **Features Grid**: 3 columns (lg:grid-cols-3) showcasing AI Analysis, Live Traffic, Emergency Services
- **How It Works**: Stepped process with illustrations (4 steps, grid-cols-2 lg:grid-cols-4)
- **India Coverage Map**: Interactive section displaying 28 states coverage with statistics overlay
- **Trust Section**: 2-column grid with safety certifications and emergency response partnerships
- **CTA Footer**: Full-width with newsletter signup and emergency contacts preview

### Dashboard
- **Header**: Sticky navigation (h-16) with quick location search, notification bell, emergency SOS button (always visible, right-aligned)
- **Main Layout**: Sidebar (w-64, hidden on mobile) + content area with grid-cols-1 lg:grid-cols-3 for metric cards
- **Map Section**: Full-width interactive map (h-96 lg:h-[500px]) with floating route controls (absolute positioning, top-4 left-4)
- **Stats Cards**: Grid of 3-4 cards showing active routes, fuel costs (₹), distance (km), ETA
- **Quick Actions**: Horizontal scroll on mobile, grid-cols-4 on desktop for New Route, Essentials, Analytics, Emergency

### Route Planner
- **Two-Panel Layout**: Left sidebar (w-96) for route inputs and suggestions, right panel for full map
- **Input Section**: Stacked vertically with "From" (auto-populated with live location), "To", departure time, vehicle type
- **Route Comparison**: Expandable cards (space-y-4) showing 3 route options with metrics: distance, time, fuel cost, safety score (1-10), weather alerts
- **Map Markers**: Custom pins for origin (green), destination (red), waypoints (blue), hazards (orange)

### Analytics
- **Grid Layout**: grid-cols-1 lg:grid-cols-2 for chart containers
- **Chart Cards**: Each card (min-h-[300px]) contains title, timeframe selector, and Chart.js visualization
- **Charts Include**: Route frequency bar chart, fuel expenditure line graph (₹/month), distance trends, popular destinations map heatmap
- **Filters Bar**: Sticky top bar with date range, city selector, route type toggles

### Essentials
- **Category Tabs**: Horizontal tabs for Petrol Pumps, Hospitals, Toll Plazas, EV Chargers, Dhabas, Rest Stops (scrollable on mobile)
- **List + Map Split**: grid-cols-1 lg:grid-cols-2 with scrollable list (max-h-[600px] overflow-y-auto) and map
- **Service Cards**: Each showing name, distance from route, contact, rating (stars), operating hours
- **Filter Sidebar**: Distance radius slider (0-50km), amenities checkboxes, sort options

### Emergency
- **Alert Banner**: Full-width red banner (if active alert) with dismissible close
- **Quick Dial Grid**: Large buttons grid-cols-2 lg:grid-cols-4 for Police (100), Ambulance (108), Highway (1033), Fire (101)
- **SOS Button**: Prominent center button (h-32 w-32, rounded-full) that triggers location sharing
- **Nearby Hospitals**: Auto-populated list with directions, phone numbers, distance
- **Safety Checklist**: Expandable accordion with emergency preparedness tips

## Component Library

### Navigation
- **Top Nav**: Transparent on landing hero, solid white with shadow on scroll. Logo left, menu center, CTA + location indicator right
- **Mobile Menu**: Slide-in drawer from right with stacked links

### Cards
- **Standard Card**: Rounded-lg, shadow-md, p-6, hover:shadow-lg transition
- **Route Card**: Border-l-4 accent for selected route, includes metrics row (grid-cols-3)
- **Service Card**: Compact design with icon (h-12 w-12), text-left alignment

### Buttons
- **Primary CTA**: px-8 py-3, rounded-lg, font-semibold
- **Secondary**: Border variant with px-6 py-2
- **Icon Buttons**: Square (h-10 w-10) or circular for maps, rounded-full for FAB

### Forms
- **Input Fields**: Full-width with labels above, focus ring, icons inside (location pin, calendar)
- **Auto-complete**: Dropdown suggestions for Indian cities (max-h-60 overflow-y-auto)

### Maps
- **Container**: Rounded corners (rounded-xl), shadow-lg
- **Controls**: Floating zoom buttons (absolute, right-4 bottom-4), layer toggle (top-right)

### Data Visualization
- **Chart Containers**: White background cards with p-6, grid placement
- **Tooltips**: On hover showing detailed Indian-format data (₹, km, time)

## Images
- **Hero Image**: Right half of hero section - illustrated/abstract India map with glowing route lines connecting major cities (Delhi, Mumbai, Bangalore, Chennai). Use gradient overlays for depth
- **Feature Icons**: Heroicons for UI elements (map-pin, chart-bar, shield-check, lightning-bolt, phone)
- **Service Listings**: Generic icons for each category (no photos needed)
- **Emergency Section**: Shield/medical cross illustrations, NO distracting imagery

## Mobile Optimization
- **Bottom Navigation**: Fixed bottom bar (h-16) on mobile for Dashboard, Routes, Essentials, Emergency, More
- **Collapsible Sections**: Accordion-style for filters and route details
- **Touch Targets**: Minimum h-12 for all interactive elements
- **Map Controls**: Larger tap areas (h-12 w-12) with adequate spacing

## Accessibility
- **Focus States**: Visible ring-2 on all interactive elements
- **Color Contrast**: Ensure 4.5:1 minimum for all text
- **Screen Reader**: Descriptive aria-labels for map markers, emergency buttons
- **Keyboard Navigation**: Full tab order through forms and controls

## India-Specific Considerations
- **Measurements**: Always display km (not miles), ₹ currency symbol, 24-hour time format
- **Language**: English primary, space for Hindi transliteration in future
- **Data Format**: DD/MM/YYYY for dates, Indian number system (lakhs, crores) for large numbers
- **Emergency Numbers**: Prominently display Indian emergency contacts in every relevant section