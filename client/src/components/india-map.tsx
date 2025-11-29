import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { INDIA_CENTER } from "@/lib/india-data";

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom marker icons
const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

export const originIcon = createCustomIcon("#22c55e");
export const destinationIcon = createCustomIcon("#ef4444");
export const waypointIcon = createCustomIcon("#3b82f6");
export const serviceIcon = createCustomIcon("#f59e0b");

interface MapMarker {
  lat: number;
  lng: number;
  label: string;
  type?: "origin" | "destination" | "waypoint" | "service";
}

interface RoutePolyline {
  positions: [number, number][];
  color?: string;
  weight?: number;
}

interface IndiaMapProps {
  markers?: MapMarker[];
  polylines?: RoutePolyline[];
  center?: { lat: number; lng: number };
  zoom?: number;
  className?: string;
  onMapClick?: (lat: number, lng: number) => void;
}

function MapController({ center, zoom }: { center: { lat: number; lng: number }; zoom: number }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView([center.lat, center.lng], zoom);
  }, [center, zoom, map]);
  
  return null;
}

export function IndiaMap({
  markers = [],
  polylines = [],
  center = INDIA_CENTER,
  zoom = 5,
  className = "",
  onMapClick,
}: IndiaMapProps) {
  const mapRef = useRef<L.Map>(null);

  const getMarkerIcon = (type?: string) => {
    switch (type) {
      case "origin": return originIcon;
      case "destination": return destinationIcon;
      case "waypoint": return waypointIcon;
      case "service": return serviceIcon;
      default: return undefined;
    }
  };

  return (
    <div className={`relative rounded-xl overflow-hidden ${className}`}>
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        ref={mapRef}
        className="h-full w-full"
        style={{ minHeight: "400px" }}
        scrollWheelZoom={true}
        onClick={(e: any) => onMapClick?.(e.latlng.lat, e.latlng.lng)}
      >
        <MapController center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {markers.map((marker, index) => (
          <Marker
            key={`marker-${index}`}
            position={[marker.lat, marker.lng]}
            icon={getMarkerIcon(marker.type)}
          >
            <Popup>
              <div className="font-medium">{marker.label}</div>
            </Popup>
          </Marker>
        ))}

        {polylines.map((polyline, index) => (
          <Polyline
            key={`polyline-${index}`}
            positions={polyline.positions}
            color={polyline.color || "#3b82f6"}
            weight={polyline.weight || 4}
            opacity={0.8}
          />
        ))}
      </MapContainer>
    </div>
  );
}

export function SmallMap({
  lat,
  lng,
  label,
  className = "",
}: {
  lat: number;
  lng: number;
  label: string;
  className?: string;
}) {
  return (
    <div className={`relative rounded-lg overflow-hidden ${className}`}>
      <MapContainer
        center={[lat, lng]}
        zoom={13}
        className="h-full w-full"
        style={{ minHeight: "200px" }}
        scrollWheelZoom={false}
        dragging={false}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]}>
          <Popup>{label}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
