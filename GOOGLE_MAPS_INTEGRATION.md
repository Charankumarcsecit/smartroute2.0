# Google Maps API Integration

## Overview
The route planner now uses real Google Maps data instead of estimated calculations, providing accurate routes, distances, durations, and turn-by-turn navigation.

## Features Implemented

### 1. Real Route Data from Google Maps
- **Directions API**: Fetches actual driving routes with real-time data
- **Alternative Routes**: Up to 3 different route options
- **Accurate Distances**: Real road distances instead of straight-line calculations
- **Realistic Durations**: Actual travel times based on current traffic patterns
- **Turn-by-Turn Navigation**: Step-by-step driving instructions
- **Route Polylines**: Encoded polylines for map visualization

### 2. Enhanced Geocoding
- **Primary**: Google Maps Geocoding API for accurate location resolution
- **Fallback**: OpenStreetMap Nominatim for redundancy
- **Smart Error Handling**: Automatically switches to backup if primary fails

### 3. API Key Management
- **Environment Variable**: Stored securely in `.env` file
- **Fallback**: Hardcoded as backup if environment variable not set
- **API Key**: `AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw`

## Files Modified

### 1. `server/google-maps.ts` (NEW)
Core Google Maps API integration module:
- `getRouteFromGoogleMaps()` - Fetches real route data
- `geocodeAddress()` - Converts addresses to coordinates
- `getPlaceDetails()` - Retrieves place information

### 2. `server/routes.ts`
Updated route analysis endpoint:
- Replaced mock `generateRouteOptions()` with real Google Maps API calls
- Converts Google Maps response (meters/seconds) to app format (km/minutes)
- Calculates fuel costs based on real distances
- Includes route polylines and navigation steps
- Enhanced geocoding endpoint with Google Maps as primary

### 3. `server/index.ts`
Added environment variable support:
- Imports `dotenv` package
- Loads `.env` file on startup

### 4. `.env`
Added Google Maps API key:
```
GOOGLE_MAPS_API_KEY=AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw
```

### 5. `package.json`
Fixed Windows compatibility:
- Changed `NODE_ENV=development` to `set NODE_ENV=development&&`
- Added `dotenv` dependency

## API Endpoints Enhanced

### POST `/api/routes/analyze`
**Request:**
```json
{
  "origin": {
    "lat": 13.0827,
    "lng": 80.2707,
    "name": "Chennai"
  },
  "destination": {
    "lat": 19.0760,
    "lng": 72.8777,
    "name": "Mumbai"
  },
  "vehicleType": "car"
}
```

**Response:**
```json
{
  "bestRoute": {
    "id": "1",
    "name": "Fastest Route",
    "distance": 1378.5,
    "duration": 1247,
    "fuelCost": 9385,
    "tollCost": 689,
    "safetyScore": 8,
    "trafficLevel": "moderate",
    "weatherCondition": "Clear",
    "highlights": [
      "Real-time Google Maps route",
      "Fastest path",
      "85 route segments"
    ],
    "waypoints": [...],
    "googlePolyline": "encoded_polyline_data",
    "steps": [...]
  },
  "alternateRoutes": [...],
  "overallRecommendation": "...",
  "safetyTips": [...],
  "weatherAdvisory": "...",
  "estimatedFuelSavings": 250
}
```

### GET `/api/places/geocode?q=location`
Now uses Google Maps Geocoding API as primary source with OpenStreetMap fallback.

## How It Works

### Route Analysis Flow:
1. User enters origin and destination in route planner
2. Frontend sends coordinates to `/api/routes/analyze`
3. Server calls `getRouteFromGoogleMaps()` with coordinates
4. Google Maps Directions API returns:
   - Multiple route options
   - Real distances in meters
   - Actual durations in seconds
   - Encoded polylines
   - Turn-by-turn steps
5. Server converts to application format:
   - Meters → Kilometers
   - Seconds → Minutes
   - Calculates fuel costs based on vehicle type
   - Adds toll estimates
6. OpenAI analyzes route for recommendations
7. Response sent to frontend with real data

### Geocoding Flow:
1. User types location in search
2. Frontend requests geocoding via `/api/places/geocode`
3. Server tries Google Maps Geocoding API first
4. If Google fails, falls back to OpenStreetMap Nominatim
5. Returns coordinates for route calculation

## Benefits

### Accuracy
- Real road distances instead of straight-line estimates
- Actual travel times based on current conditions
- Proper route planning following actual roads

### Reliability
- Multiple route alternatives for user choice
- Fallback mechanisms for API failures
- Graceful error handling

### User Experience
- Google Maps-quality routing
- Turn-by-turn navigation instructions
- Visual route polylines for map display
- Real-time traffic considerations

## Testing

### Test the Route Planner:
1. Open http://localhost:5000 in Chrome
2. Navigate to Route Planner
3. Enter locations:
   - **From**: Chennai
   - **To**: Mumbai
4. Select vehicle type (Car, SUV, Bike, Truck)
5. Click "Plan Route"
6. Verify:
   - ✅ Real distances (~1300km for Chennai-Mumbai)
   - ✅ Realistic durations (~20 hours)
   - ✅ Accurate fuel costs
   - ✅ Multiple route options
   - ✅ Turn-by-turn steps

### Test Custom Locations:
1. Type any location in India
2. Examples:
   - Specific addresses: "123 MG Road, Bangalore"
   - Landmarks: "Gateway of India"
   - Areas: "Connaught Place, Delhi"
3. Verify geocoding works correctly

## API Usage Limits

Google Maps APIs have usage quotas:
- **Directions API**: $5 per 1000 requests (first $200/month free)
- **Geocoding API**: $5 per 1000 requests (first $200/month free)
- **Places API**: $17 per 1000 requests (first $200/month free)

Current setup includes fallback to OpenStreetMap to minimize costs.

## Environment Variables

Ensure `.env` file contains:
```
GOOGLE_MAPS_API_KEY=AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw
```

## Next Steps (Optional Enhancements)

1. **Display Routes on Map**: Decode polylines and render on India map
2. **Traffic Layer**: Show real-time traffic conditions
3. **Places Autocomplete**: Use Google Places API for location search
4. **Elevation Data**: Show terrain and elevation profiles
5. **Transit Modes**: Add public transport routing options
6. **Avoid Options**: Highways, tolls, ferries customization

## Troubleshooting

### Routes Not Working
- Check console for API errors
- Verify API key in `.env` file
- Ensure internet connection for Google Maps API
- Check browser console for network errors

### Geocoding Fails
- System automatically falls back to OpenStreetMap
- Check if location name is spelled correctly
- Try adding city/state for better results

### Server Errors
- Restart server: `npm run dev`
- Check terminal for error messages
- Verify all dependencies installed: `npm install`
