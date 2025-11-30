import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Navigation, 
  Layers, 
  MapPin, 
  Activity, 
  Satellite,
  Map as MapIcon,
  ZoomIn,
  ZoomOut,
  Locate
} from 'lucide-react';

interface GoogleMapProps {
  origin?: { lat: number; lng: number; name: string } | null;
  destination?: { lat: number; lng: number; name: string } | null;
  routes?: Array<{
    polyline?: string;
    steps?: Array<{
      start_location: { lat: number; lng: number };
      end_location: { lat: number; lng: number };
      instructions: string;
      distance: number;
      duration: number;
    }>;
  }>;
  onLocationSelect?: (location: { lat: number; lng: number; address: string }) => void;
  showTraffic?: boolean;
  selectedRouteIndex?: number;
}

declare global {
  interface Window {
    google: any;
  }
}

export function GoogleMap({ 
  origin, 
  destination, 
  routes = [],
  onLocationSelect,
  showTraffic: initialShowTraffic = false,
  selectedRouteIndex = 0
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const directionsRendererRef = useRef<any[]>([]);
  const markersRef = useRef<any[]>([]);
  const trafficLayerRef = useRef<any>(null);
  
  const [mapType, setMapType] = useState<'roadmap' | 'satellite' | 'hybrid' | 'terrain'>('roadmap');
  const [showTraffic, setShowTraffic] = useState(initialShowTraffic);
  const [isStreetView, setIsStreetView] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || !window.google) return;

    const map = new window.google.maps.Map(mapRef.current, {
      center: { lat: 20.5937, lng: 78.9629 }, // Center of India
      zoom: 5,
      mapTypeId: mapType,
      mapTypeControl: true,
      streetViewControl: true,
      fullscreenControl: true,
      zoomControl: true,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'on' }]
        }
      ]
    });

    mapInstanceRef.current = map;

    // Add click listener for location selection
    if (onLocationSelect) {
      map.addListener('click', async (e: any) => {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        
        // Reverse geocode to get address
        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ location: { lat, lng } }, (results: any, status: any) => {
          if (status === 'OK' && results[0]) {
            onLocationSelect({
              lat,
              lng,
              address: results[0].formatted_address
            });
          }
        });
      });
    }

    return () => {
      // Cleanup
      directionsRendererRef.current.forEach(renderer => renderer.setMap(null));
      markersRef.current.forEach(marker => marker.setMap(null));
      if (trafficLayerRef.current) trafficLayerRef.current.setMap(null);
    };
  }, []);

  // Update map type
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setMapTypeId(mapType);
    }
  }, [mapType]);

  // Handle traffic layer
  useEffect(() => {
    if (!mapInstanceRef.current || !window.google) return;

    if (showTraffic) {
      if (!trafficLayerRef.current) {
        trafficLayerRef.current = new window.google.maps.TrafficLayer();
      }
      trafficLayerRef.current.setMap(mapInstanceRef.current);
    } else {
      if (trafficLayerRef.current) {
        trafficLayerRef.current.setMap(null);
      }
    }
  }, [showTraffic]);

  // Update markers and routes
  useEffect(() => {
    if (!mapInstanceRef.current || !window.google) return;

    // Clear existing markers and routes
    directionsRendererRef.current.forEach(renderer => renderer.setMap(null));
    markersRef.current.forEach(marker => marker.setMap(null));
    directionsRendererRef.current = [];
    markersRef.current = [];

    const bounds = new window.google.maps.LatLngBounds();

    // Add origin marker
    if (origin) {
      const originMarker = new window.google.maps.Marker({
        position: { lat: origin.lat, lng: origin.lng },
        map: mapInstanceRef.current,
        title: origin.name,
        label: {
          text: 'A',
          color: 'white',
          fontWeight: 'bold'
        },
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 12,
          fillColor: '#22c55e',
          fillOpacity: 1,
          strokeColor: 'white',
          strokeWeight: 2
        }
      });

      const originInfoWindow = new window.google.maps.InfoWindow({
        content: `<div style="padding: 8px;"><strong>Origin</strong><br/>${origin.name}</div>`
      });

      originMarker.addListener('click', () => {
        originInfoWindow.open(mapInstanceRef.current, originMarker);
      });

      markersRef.current.push(originMarker);
      bounds.extend({ lat: origin.lat, lng: origin.lng });
    }

    // Add destination marker
    if (destination) {
      const destMarker = new window.google.maps.Marker({
        position: { lat: destination.lat, lng: destination.lng },
        map: mapInstanceRef.current,
        title: destination.name,
        label: {
          text: 'B',
          color: 'white',
          fontWeight: 'bold'
        },
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 12,
          fillColor: '#ef4444',
          fillOpacity: 1,
          strokeColor: 'white',
          strokeWeight: 2
        }
      });

      const destInfoWindow = new window.google.maps.InfoWindow({
        content: `<div style="padding: 8px;"><strong>Destination</strong><br/>${destination.name}</div>`
      });

      destMarker.addListener('click', () => {
        destInfoWindow.open(mapInstanceRef.current, destMarker);
      });

      markersRef.current.push(destMarker);
      bounds.extend({ lat: destination.lat, lng: destination.lng });
    }

    // Draw routes
    if (routes.length > 0 && origin && destination) {
      routes.forEach((route, index) => {
        const isSelected = index === selectedRouteIndex;
        const color = isSelected ? '#3b82f6' : '#94a3b8';
        const opacity = isSelected ? 0.8 : 0.4;
        const zIndex = isSelected ? 100 : index;

        if (route.polyline) {
          // Decode polyline
          const path = window.google.maps.geometry.encoding.decodePath(route.polyline);
          
          const polylineObj = new window.google.maps.Polyline({
            path: path,
            geodesic: true,
            strokeColor: color,
            strokeOpacity: opacity,
            strokeWeight: isSelected ? 5 : 3,
            zIndex: zIndex,
            map: mapInstanceRef.current
          });

          // Add click listener to select route
          polylineObj.addListener('click', () => {
            // Notify parent component if needed
          });

          directionsRendererRef.current.push(polylineObj);
        } else if (route.steps && route.steps.length > 0) {
          // Draw path from steps
          const path = route.steps.map(step => ({
            lat: step.start_location.lat,
            lng: step.start_location.lng
          }));
          path.push({
            lat: route.steps[route.steps.length - 1].end_location.lat,
            lng: route.steps[route.steps.length - 1].end_location.lng
          });

          const polylineObj = new window.google.maps.Polyline({
            path: path,
            geodesic: true,
            strokeColor: color,
            strokeOpacity: opacity,
            strokeWeight: isSelected ? 5 : 3,
            zIndex: zIndex,
            map: mapInstanceRef.current
          });

          directionsRendererRef.current.push(polylineObj);
        }
      });
    }

    // Fit bounds if we have origin or destination
    if (origin || destination) {
      mapInstanceRef.current.fitBounds(bounds);
      
      // Add some padding
      setTimeout(() => {
        const currentZoom = mapInstanceRef.current.getZoom();
        if (currentZoom > 12) {
          mapInstanceRef.current.setZoom(12);
        }
      }, 100);
    }

  }, [origin, destination, routes, selectedRouteIndex]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      const currentZoom = mapInstanceRef.current.getZoom();
      mapInstanceRef.current.setZoom(currentZoom + 1);
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      const currentZoom = mapInstanceRef.current.getZoom();
      mapInstanceRef.current.setZoom(currentZoom - 1);
    }
  };

  const handleRecenter = () => {
    if (mapInstanceRef.current && origin) {
      mapInstanceRef.current.panTo({ lat: origin.lat, lng: origin.lng });
      mapInstanceRef.current.setZoom(10);
    }
  };

  return (
    <Card className="relative overflow-hidden shadow-2xl border-2">
      <div ref={mapRef} className="w-full h-[600px]" />
      
      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-3">
        {/* Map Type Selector - Enhanced Design */}
        <div className="backdrop-blur-md bg-white/95 rounded-2xl shadow-2xl p-1.5 border border-gray-200/50">
          <div className="grid gap-1">
            <button
              onClick={() => setMapType('roadmap')}
              className={`group relative flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                mapType === 'roadmap'
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg scale-105'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <MapIcon className={`h-5 w-5 transition-transform duration-300 ${
                mapType === 'roadmap' ? 'scale-110' : 'group-hover:scale-110'
              }`} />
              <span className="font-semibold text-sm">Map</span>
              {mapType === 'roadmap' && (
                <div className="absolute -right-1 -top-1 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              )}
            </button>
            
            <button
              onClick={() => setMapType('satellite')}
              className={`group relative flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                mapType === 'satellite'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg scale-105'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <Satellite className={`h-5 w-5 transition-transform duration-300 ${
                mapType === 'satellite' ? 'scale-110' : 'group-hover:scale-110'
              }`} />
              <span className="font-semibold text-sm">Satellite</span>
              {mapType === 'satellite' && (
                <div className="absolute -right-1 -top-1 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              )}
            </button>
            
            <button
              onClick={() => setMapType('terrain')}
              className={`group relative flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                mapType === 'terrain'
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg scale-105'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <Layers className={`h-5 w-5 transition-transform duration-300 ${
                mapType === 'terrain' ? 'scale-110' : 'group-hover:scale-110'
              }`} />
              <span className="font-semibold text-sm">Terrain</span>
              {mapType === 'terrain' && (
                <div className="absolute -right-1 -top-1 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              )}
            </button>
          </div>
        </div>

        {/* Traffic Toggle - Enhanced */}
        <Button
          size="sm"
          variant={showTraffic ? 'default' : 'outline'}
          onClick={() => setShowTraffic(!showTraffic)}
          className={`backdrop-blur-md bg-white/95 shadow-2xl border-2 transition-all duration-300 hover:scale-105 ${
            showTraffic 
              ? 'bg-gradient-to-r from-red-500 to-red-600 text-white border-red-400' 
              : 'border-gray-200 hover:bg-gray-50'
          }`}
        >
          <Activity className={`h-4 w-4 mr-2 ${showTraffic ? 'animate-pulse' : ''}`} />
          <span className="font-semibold">{showTraffic ? 'Live' : 'Show'} Traffic</span>
        </Button>

        {/* Zoom Controls - Enhanced */}
        <div className="backdrop-blur-md bg-white/95 rounded-2xl shadow-2xl p-1.5 border border-gray-200/50">
          <div className="space-y-1">
            <button
              onClick={handleZoomIn}
              className="w-full p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white transition-all duration-300 hover:scale-105 group"
            >
              <ZoomIn className="h-5 w-5 mx-auto transition-transform group-hover:scale-110" />
            </button>
            <button
              onClick={handleZoomOut}
              className="w-full p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white transition-all duration-300 hover:scale-105 group"
            >
              <ZoomOut className="h-5 w-5 mx-auto transition-transform group-hover:scale-110" />
            </button>
            <button
              onClick={handleRecenter}
              className="w-full p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white transition-all duration-300 hover:scale-105 group"
            >
              <Locate className="h-5 w-5 mx-auto transition-transform group-hover:scale-110" />
            </button>
          </div>
        </div>
      </div>

      {/* Route Legend - Enhanced */}
      {routes.length > 1 && (
        <div className="absolute bottom-4 left-4 backdrop-blur-md bg-white/95 rounded-2xl shadow-2xl p-4 border border-gray-200/50">
          <div className="text-sm font-bold mb-3 text-gray-800">Available Routes</div>
          <div className="space-y-2.5">
            {routes.map((_, index) => (
              <div key={index} className="flex items-center gap-3 text-sm group hover:scale-105 transition-transform duration-200">
                <div 
                  className="w-10 h-1.5 rounded-full transition-all duration-300"
                  style={{ 
                    backgroundColor: index === selectedRouteIndex ? '#3b82f6' : '#94a3b8',
                    opacity: index === selectedRouteIndex ? 1 : 0.5,
                    boxShadow: index === selectedRouteIndex ? '0 0 10px rgba(59, 130, 246, 0.5)' : 'none'
                  }}
                />
                <span className={`transition-all duration-200 ${
                  index === selectedRouteIndex ? 'font-bold text-blue-600' : 'text-gray-600'
                }`}>
                  Route {index + 1}
                </span>
                {index === selectedRouteIndex && (
                  <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700 border-blue-300 animate-pulse">
                    Active
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
