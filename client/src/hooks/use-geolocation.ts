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
  detectionMethod: 'gps' | 'ip' | 'default' | null;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    accuracy: null,
    error: null,
    loading: true,
    nearestCity: null,
    detectionMethod: null,
  });

  const findNearestCity = useCallback((lat: number, lng: number): IndianCity => {
    let nearest = indianCities[0];
    let minDistance = Infinity;

    // Prioritize metro cities within a reasonable distance (50km)
    const metroCities = indianCities.filter(city => city.isMetro);
    
    for (const city of metroCities) {
      const distance = calculateDistance(lat, lng, city.lat, city.lng);
      if (distance < 50 && distance < minDistance) {
        minDistance = distance;
        nearest = city;
      }
    }
    
    // If no metro city found within 50km, find the nearest city overall
    if (minDistance === Infinity) {
      for (const city of indianCities) {
        const distance = calculateDistance(lat, lng, city.lat, city.lng);
        if (distance < minDistance) {
          minDistance = distance;
          nearest = city;
        }
      }
    }

    return nearest;
  }, []);

  const getIPBasedLocation = useCallback(async () => {
    try {
      const response = await fetch('/api/location/ip');
      if (!response.ok) throw new Error('IP location failed');
      
      const data = await response.json();
      const nearestCity = findNearestCity(data.lat, data.lng);
      
      console.log('IP-based location:', {
        detected: `${data.city}, ${data.region}`,
        coordinates: `${data.lat}, ${data.lng}`,
        nearestCity: nearestCity.name,
        source: data.source
      });

      setState({
        latitude: data.lat,
        longitude: data.lng,
        accuracy: null,
        error: null,
        loading: false,
        nearestCity,
        detectionMethod: 'ip',
      });
      
      return true;
    } catch (error) {
      console.error('IP geolocation failed:', error);
      return false;
    }
  }, [findNearestCity]);

  const getCurrentPosition = useCallback(async () => {
    if (!navigator.geolocation) {
      console.warn('Geolocation not supported, falling back to IP location');
      const ipSuccess = await getIPBasedLocation();
      if (!ipSuccess) {
        setState(prev => ({
          ...prev,
          error: "Geolocation is not supported by your browser",
          loading: false,
          nearestCity: indianCities[0],
          detectionMethod: 'default',
        }));
      }
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    // Try GPS first with high accuracy
    console.log('Requesting GPS location with high accuracy...');
    
    const gpsPromise = new Promise<boolean>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude, accuracy } = position.coords;
          const nearestCity = findNearestCity(latitude, longitude);
          
          console.log('✅ GPS location detected:', {
            latitude: latitude.toFixed(6),
            longitude: longitude.toFixed(6),
            accuracy: accuracy ? `${Math.round(accuracy)}m` : 'unknown',
            nearestCity: nearestCity.name,
            timestamp: new Date(position.timestamp).toLocaleTimeString(),
          });
          
          setState({
            latitude,
            longitude,
            accuracy,
            error: null,
            loading: false,
            nearestCity,
            detectionMethod: 'gps',
          });
          resolve(true);
        },
        (error) => {
          console.error('❌ GPS error:', {
            code: error.code,
            message: error.message,
            details: error.code === 1 ? 'Permission denied' : 
                    error.code === 2 ? 'Position unavailable' : 
                    error.code === 3 ? 'Timeout' : 'Unknown error'
          });
          resolve(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000, // 15 second timeout for GPS
          maximumAge: 0, // Don't use cached position
        }
      );
    });

    // Wait for GPS, if it fails, use IP location
    const gpsSuccess = await gpsPromise;
    
    if (!gpsSuccess) {
      console.log('GPS failed, falling back to IP-based location');
      const ipSuccess = await getIPBasedLocation();
      
      if (!ipSuccess) {
        // Final fallback to Chennai
        setState({
          latitude: 13.0827,
          longitude: 80.2707,
          accuracy: null,
          error: "Using default location",
          loading: false,
          nearestCity: indianCities.find(c => c.name === "Chennai") || indianCities[0],
          detectionMethod: 'default',
        });
      }
    }
  }, [findNearestCity, getIPBasedLocation]);

  useEffect(() => {
    getCurrentPosition();
  }, [getCurrentPosition]);

  return {
    ...state,
    refresh: getCurrentPosition,
  };
}
