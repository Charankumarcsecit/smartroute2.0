import { useState, useEffect, useRef, useCallback } from "react";
import { MapPin, Locate, Loader2, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { IndianCity } from "@shared/schema";

interface GooglePlaceSearchProps {
  value: IndianCity | null;
  onChange: (place: IndianCity) => void;
  placeholder?: string;
  label?: string;
  showLocationButton?: boolean;
  onUseCurrentLocation?: () => void;
  currentLocationCity?: IndianCity | null;
  className?: string;
  disabled?: boolean;
}

declare global {
  interface Window {
    google: any;
  }
}

export function GooglePlaceSearch({
  value,
  onChange,
  placeholder = "Search for a place...",
  label,
  showLocationButton = false,
  onUseCurrentLocation,
  currentLocationCity,
  className,
  disabled = false,
}: GooglePlaceSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState(value?.name || "");

  useEffect(() => {
    if (!window.google || !inputRef.current) return;

    // Initialize Google Places Autocomplete
    autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
      componentRestrictions: { country: 'in' }, // Restrict to India
      fields: ['formatted_address', 'geometry', 'name', 'address_components'],
      types: ['geocode', 'establishment']
    });

    // Listen for place selection
    autocompleteRef.current.addListener('place_changed', () => {
      const place = autocompleteRef.current.getPlace();
      
      if (!place.geometry || !place.geometry.location) {
        console.log('No details available for input:', place.name);
        return;
      }

      setIsLoading(true);

      // Extract state from address components
      let state = 'India';
      if (place.address_components) {
        const stateComponent = place.address_components.find((component: any) =>
          component.types.includes('administrative_area_level_1')
        );
        if (stateComponent) {
          state = stateComponent.long_name;
        }
      }

      // Create IndianCity object
      const selectedPlace: IndianCity = {
        name: place.name || place.formatted_address.split(',')[0],
        state: state,
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
        isMetro: false,
      };

      setInputValue(selectedPlace.name);
      onChange(selectedPlace);
      setIsLoading(false);
    });

    return () => {
      if (autocompleteRef.current) {
        window.google.maps.event.clearInstanceListeners(autocompleteRef.current);
      }
    };
  }, [onChange]);

  // Update input when value changes externally
  useEffect(() => {
    if (value) {
      setInputValue(value.name);
    }
  }, [value]);

  const handleUseLocation = useCallback(() => {
    if (onUseCurrentLocation) {
      setIsLoading(true);
      onUseCurrentLocation();
      setTimeout(() => setIsLoading(false), 1000);
    }
  }, [onUseCurrentLocation]);

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label className="text-sm font-medium flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {label}
        </label>
      )}
      
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={disabled || isLoading}
            className="pr-10"
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          )}
          {value && !isLoading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <MapPin className="h-4 w-4 text-green-600" />
            </div>
          )}
        </div>

        {showLocationButton && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleUseLocation}
            disabled={disabled || isLoading}
            title="Use current location"
          >
            <Locate className="h-4 w-4" />
          </Button>
        )}
      </div>

      {value && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Navigation className="h-3 w-3" />
          <span>{value.state}</span>
          {value.isMetro && (
            <Badge variant="secondary" className="text-xs">Metro City</Badge>
          )}
        </div>
      )}

      {currentLocationCity && !value && (
        <div className="text-xs text-muted-foreground flex items-center gap-1">
          <Locate className="h-3 w-3" />
          Detected: {currentLocationCity.name}, {currentLocationCity.state}
        </div>
      )}
    </div>
  );
}
