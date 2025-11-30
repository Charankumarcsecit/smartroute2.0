// Google Maps API integration
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY || 'AIzaSyDiQMYby9u549HpU6D-1l-FmrUi_DglFTw';

interface RouteDetails {
  distance: number; // in meters
  duration: number; // in seconds
  polyline: string;
  steps: Array<{
    distance: number;
    duration: number;
    instruction: string;
    start_location: { lat: number; lng: number };
    end_location: { lat: number; lng: number };
  }>;
}

export async function getRouteFromGoogleMaps(
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number },
  mode: 'driving' | 'walking' | 'bicycling' | 'transit' = 'driving',
  alternatives: boolean = true
): Promise<RouteDetails[]> {
  try {
    const originStr = `${origin.lat},${origin.lng}`;
    const destStr = `${destination.lat},${destination.lng}`;
    
    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${originStr}&destination=${destStr}&mode=${mode}&alternatives=${alternatives}&key=${GOOGLE_MAPS_API_KEY}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Google Maps API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    if (data.status !== 'OK') {
      throw new Error(`Google Maps API status: ${data.status}`);
    }
    
    const routes: RouteDetails[] = [];
    
    for (const route of data.routes) {
      const leg = route.legs[0]; // First leg of the journey
      
      routes.push({
        distance: leg.distance.value, // meters
        duration: leg.duration.value, // seconds
        polyline: route.overview_polyline.points,
        steps: leg.steps.map((step: any) => ({
          distance: step.distance.value,
          duration: step.duration.value,
          instruction: step.html_instructions.replace(/<[^>]*>/g, ''), // Remove HTML tags
          start_location: {
            lat: step.start_location.lat,
            lng: step.start_location.lng,
          },
          end_location: {
            lat: step.end_location.lat,
            lng: step.end_location.lng,
          },
        })),
      });
    }
    
    return routes;
  } catch (error) {
    console.error('Google Maps API error:', error);
    throw error;
  }
}

export async function getPlaceDetails(placeId: string) {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_MAPS_API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status !== 'OK') {
      throw new Error(`Place details error: ${data.status}`);
    }
    
    return data.result;
  } catch (error) {
    console.error('Place details error:', error);
    throw error;
  }
}

export async function geocodeAddress(address: string) {
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&region=in&key=${GOOGLE_MAPS_API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status !== 'OK') {
      throw new Error(`Geocoding error: ${data.status}`);
    }
    
    const result = data.results[0];
    
    return {
      lat: result.geometry.location.lat,
      lng: result.geometry.location.lng,
      formatted_address: result.formatted_address,
      place_id: result.place_id,
    };
  } catch (error) {
    console.error('Geocoding error:', error);
    throw error;
  }
}

// Map service types to Google Places API types
const SERVICE_TYPE_MAPPING: Record<string, string> = {
  // Transportation
  airport: 'airport',
  railway: 'train_station',
  busstand: 'bus_station',
  taxi: 'taxi_stand',
  
  // Fuel
  petrol: 'gas_station',
  ev: 'electric_vehicle_charging_station',
  
  // Medical/Emergency
  hospital: 'hospital',
  clinic: 'doctor',
  police: 'police',
  pharmacy: 'pharmacy',
  
  // Accommodation
  hotel: 'lodging',
  hostel: 'lodging',
  homestay: 'lodging',
  resort: 'lodging',
  
  // Food
  restaurant: 'restaurant',
  cafe: 'cafe',
  streetfood: 'meal_takeaway',
  
  // Finance
  atm: 'atm',
  bank: 'bank',
  exchange: 'finance',
  
  // Shopping
  supermarket: 'supermarket',
  localstore: 'store',
  mall: 'shopping_mall',
  
  // Tourist attractions
  attraction: 'tourist_attraction',
  monument: 'tourist_attraction',
  museum: 'museum',
  park: 'park',
  adventure: 'tourist_attraction',
};

export async function searchNearbyPlaces(
  location: { lat: number; lng: number },
  type: string,
  radius: number = 5000 // in meters
) {
  try {
    const placeType = SERVICE_TYPE_MAPPING[type] || type;
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${location.lat},${location.lng}&radius=${radius}&type=${placeType}&key=${GOOGLE_MAPS_API_KEY}`;
    
    console.log('🔍 Google Places API request:', { lat: location.lat, lng: location.lng, radius, type, placeType });
    
    const response = await fetch(url);
    const data = await response.json();
    
    console.log('📡 Google Places API response status:', data.status);
    
    if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
      console.warn(`Places API warning: ${data.status}`, data.error_message);
      return [];
    }
    
    if (!data.results || data.results.length === 0) {
      console.log('⚠️ No results from Google Places API');
      return [];
    }
    
    console.log('✅ Found', data.results.length, 'places from Google API');
    
    return data.results.map((place: any) => ({
      id: place.place_id,
      name: place.name,
      type: type, // Use our custom type
      lat: place.geometry.location.lat,
      lng: place.geometry.location.lng,
      address: place.vicinity || place.formatted_address || '',
      rating: place.rating || 0,
      isOpen: place.opening_hours?.open_now ?? true,
      phone: place.formatted_phone_number || null,
      city: extractCityFromAddress(place.vicinity || place.formatted_address),
      state: 'India', // Will be extracted from full address if needed
    }));
  } catch (error) {
    console.error('Places API error:', error);
    return [];
  }
}

function extractCityFromAddress(address: string): string {
  if (!address) return 'Unknown';
  
  // Common Indian city names
  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat'];
  
  for (const city of cities) {
    if (address.includes(city)) {
      return city;
    }
  }
  
  // Try to extract from comma-separated address
  const parts = address.split(',');
  if (parts.length >= 2) {
    return parts[parts.length - 2].trim();
  }
  
  return 'Unknown';
}
