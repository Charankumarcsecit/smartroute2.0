import { useState, useEffect, useCallback } from "react";
import { indianCities, calculateDistance } from "@/lib/india-data";
import type { IndianCity } from "@shared/schema";

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  error: string | null;
  loading: boolean;
  nearestCity: IndianCity | null;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    accuracy: null,
    error: null,
    loading: true,
    nearestCity: null,
  });

  const findNearestCity = useCallback((lat: number, lng: number): IndianCity => {
    let nearest = indianCities[0];
    let minDistance = Infinity;

    for (const city of indianCities) {
      const distance = calculateDistance(lat, lng, city.lat, city.lng);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = city;
      }
    }

    return nearest;
  }, []);

  const getCurrentPosition = useCallback(() => {
    if (!navigator.geolocation) {
      setState(prev => ({
        ...prev,
        error: "Geolocation is not supported by your browser",
        loading: false,
        nearestCity: indianCities[0], // Default to Delhi
      }));
      return;
    }

    setState(prev => ({ ...prev, loading: true }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const nearestCity = findNearestCity(latitude, longitude);
        
        setState({
          latitude,
          longitude,
          accuracy,
          error: null,
          loading: false,
          nearestCity,
        });
      },
      (error) => {
        let errorMessage = "Unable to retrieve your location";
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location permission denied. Using default location.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out.";
            break;
        }

        // Default to Delhi if geolocation fails
        setState({
          latitude: 28.6139,
          longitude: 77.2090,
          accuracy: null,
          error: errorMessage,
          loading: false,
          nearestCity: indianCities[0],
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes cache
      }
    );
  }, [findNearestCity]);

  useEffect(() => {
    getCurrentPosition();
  }, [getCurrentPosition]);

  return {
    ...state,
    refresh: getCurrentPosition,
  };
}
