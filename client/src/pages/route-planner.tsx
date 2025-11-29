import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IndiaMap } from "@/components/india-map";
import { CitySelector } from "@/components/city-selector";
import { RouteCard } from "@/components/route-card";
import { WeatherWidget } from "@/components/weather-widget";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  indianCities,
  generateRouteOptions,
  getWeatherForCity,
  calculateDistance,
  formatDistance,
  formatDuration,
  formatINR,
} from "@/lib/india-data";
import type { IndianCity, RouteOption, AIAnalysisResult } from "@shared/schema";
import {
  Navigation,
  MapPin,
  ArrowDown,
  Car,
  Truck,
  Bike,
  Clock,
  Sparkles,
  Route,
  AlertTriangle,
  Shield,
  RefreshCw,
  Loader2,
} from "lucide-react";

export default function RoutePlanner() {
  const { nearestCity, loading: locationLoading, refresh: refreshLocation } = useGeolocation();
  const { toast } = useToast();
  
  const [origin, setOrigin] = useState<IndianCity | null>(null);
  const [destination, setDestination] = useState<IndianCity | null>(null);
  const [vehicleType, setVehicleType] = useState("car");
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);
  const [routeOptions, setRouteOptions] = useState<RouteOption[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);

  useEffect(() => {
    if (nearestCity && !origin) {
      setOrigin(nearestCity);
    }
  }, [nearestCity, origin]);

  const analyzeRouteMutation = useMutation({
    mutationFn: async (data: { origin: IndianCity; destination: IndianCity; vehicleType: string }) => {
      const response = await apiRequest("POST", "/api/routes/analyze", data);
      return response as AIAnalysisResult;
    },
    onSuccess: (data) => {
      setAiAnalysis(data);
      if (data.bestRoute) {
        setSelectedRoute(data.bestRoute);
      }
      toast({
        title: "Route Analysis Complete",
        description: "AI has analyzed your route options.",
      });
    },
    onError: (error) => {
      toast({
        title: "Analysis Failed",
        description: "Could not analyze routes. Please try again.",
        variant: "destructive",
      });
      console.error("Route analysis error:", error);
    },
  });

  const handlePlanRoute = () => {
    if (!origin || !destination) {
      toast({
        title: "Missing Information",
        description: "Please select both origin and destination cities.",
        variant: "destructive",
      });
      return;
    }

    if (origin.name === destination.name) {
      toast({
        title: "Invalid Route",
        description: "Origin and destination cannot be the same.",
        variant: "destructive",
      });
      return;
    }

    const options = generateRouteOptions(origin, destination);
    setRouteOptions(options);
    setSelectedRoute(options[0]);
    
    analyzeRouteMutation.mutate({ origin, destination, vehicleType });
  };

  const mapMarkers = useMemo(() => {
    const markers = [];
    if (origin) {
      markers.push({ lat: origin.lat, lng: origin.lng, label: origin.name, type: "origin" as const });
    }
    if (destination) {
      markers.push({ lat: destination.lat, lng: destination.lng, label: destination.name, type: "destination" as const });
    }
    if (selectedRoute) {
      selectedRoute.waypoints.slice(1, -1).forEach((wp) => {
        markers.push({ lat: wp.lat, lng: wp.lng, label: wp.name, type: "waypoint" as const });
      });
    }
    return markers;
  }, [origin, destination, selectedRoute]);

  const mapPolylines = useMemo(() => {
    if (!selectedRoute) return [];
    return [{
      positions: selectedRoute.waypoints.map(wp => [wp.lat, wp.lng] as [number, number]),
      color: "#3b82f6",
      weight: 4,
    }];
  }, [selectedRoute]);

  const mapCenter = useMemo(() => {
    if (origin && destination) {
      return {
        lat: (origin.lat + destination.lat) / 2,
        lng: (origin.lng + destination.lng) / 2,
      };
    }
    if (origin) return { lat: origin.lat, lng: origin.lng };
    if (destination) return { lat: destination.lat, lng: destination.lng };
    return { lat: 20.5937, lng: 78.9629 };
  }, [origin, destination]);

  const mapZoom = useMemo(() => {
    if (origin && destination) {
      const distance = calculateDistance(origin.lat, origin.lng, destination.lat, destination.lng);
      if (distance > 1500) return 5;
      if (distance > 800) return 6;
      if (distance > 400) return 7;
      return 8;
    }
    return 5;
  }, [origin, destination]);

  const originWeather = origin ? getWeatherForCity(origin.name) : null;
  const destWeather = destination ? getWeatherForCity(destination.name) : null;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)]">
      <div className="lg:w-96 lg:shrink-0 lg:border-r overflow-y-auto p-4 space-y-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Route Planner</h1>
          <p className="text-sm text-muted-foreground">
            Plan your journey with AI-powered insights
          </p>
        </div>

        <Card className="overflow-visible">
          <CardContent className="p-4 space-y-4">
            <CitySelector
              value={origin}
              onChange={setOrigin}
              label="From"
              placeholder="Select origin city"
              showLocationButton
              onUseCurrentLocation={() => {
                refreshLocation();
                if (nearestCity) setOrigin(nearestCity);
              }}
              currentLocationCity={nearestCity}
              testId="input-origin"
            />

            <div className="flex justify-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <ArrowDown className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <CitySelector
              value={destination}
              onChange={setDestination}
              label="To"
              placeholder="Select destination city"
              testId="input-destination"
            />

            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Vehicle Type
              </label>
              <Select value={vehicleType} onValueChange={setVehicleType}>
                <SelectTrigger data-testid="select-vehicle">
                  <SelectValue placeholder="Select vehicle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="car">
                    <div className="flex items-center gap-2">
                      <Car className="h-4 w-4" />
                      <span>Car</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="suv">
                    <div className="flex items-center gap-2">
                      <Car className="h-4 w-4" />
                      <span>SUV</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="bike">
                    <div className="flex items-center gap-2">
                      <Bike className="h-4 w-4" />
                      <span>Bike</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="truck">
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4" />
                      <span>Truck</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              className="w-full" 
              onClick={handlePlanRoute}
              disabled={!origin || !destination || analyzeRouteMutation.isPending}
              data-testid="button-plan-route"
            >
              {analyzeRouteMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Analyze Route with AI
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {analyzeRouteMutation.isPending && (
          <Card className="overflow-visible">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                <div>
                  <p className="font-medium">AI Analysis in Progress</p>
                  <p className="text-xs text-muted-foreground">
                    Analyzing traffic, weather, and safety...
                  </p>
                </div>
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>
        )}

        {aiAnalysis && !analyzeRouteMutation.isPending && (
          <Card className="overflow-visible border-primary/50">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <CardTitle className="text-base">AI Recommendation</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">{aiAnalysis.overallRecommendation}</p>
              
              {aiAnalysis.weatherAdvisory && (
                <div className="flex items-start gap-2 p-2 rounded-lg bg-amber-50 dark:bg-amber-950/30">
                  <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700 dark:text-amber-400">
                    {aiAnalysis.weatherAdvisory}
                  </p>
                </div>
              )}

              {aiAnalysis.safetyTips && aiAnalysis.safetyTips.length > 0 && (
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">Safety Tips:</p>
                  <ul className="text-xs space-y-1">
                    {aiAnalysis.safetyTips.slice(0, 3).map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Shield className="h-3 w-3 text-green-500 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {aiAnalysis.estimatedFuelSavings > 0 && (
                <Badge variant="secondary" className="text-green-600">
                  Save up to {formatINR(aiAnalysis.estimatedFuelSavings)} on fuel
                </Badge>
              )}
            </CardContent>
          </Card>
        )}

        {routeOptions.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Route Options</h3>
              <Badge variant="outline">{routeOptions.length} routes</Badge>
            </div>
            {routeOptions.map((route, index) => (
              <RouteCard
                key={route.id}
                route={route}
                isSelected={selectedRoute?.id === route.id}
                isBest={index === 0}
                onSelect={() => setSelectedRoute(route)}
                compact
              />
            ))}
          </div>
        )}

        {origin && destination && originWeather && destWeather && (
          <div className="grid grid-cols-2 gap-2">
            <WeatherWidget
              weather={originWeather}
              cityName={origin.name}
              compact
            />
            <WeatherWidget
              weather={destWeather}
              cityName={destination.name}
              compact
            />
          </div>
        )}
      </div>

      <div className="flex-1 relative">
        <IndiaMap
          markers={mapMarkers}
          polylines={mapPolylines}
          center={mapCenter}
          zoom={mapZoom}
          className="h-full"
        />

        {selectedRoute && (
          <div className="absolute bottom-4 left-4 right-4 lg:right-auto lg:w-96">
            <Card className="overflow-visible shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Route className="h-5 w-5 text-primary" />
                    <span className="font-medium">{selectedRoute.name}</span>
                  </div>
                  <Badge 
                    variant={selectedRoute.safetyScore >= 8 ? "default" : "secondary"}
                  >
                    Safety: {selectedRoute.safetyScore}/10
                  </Badge>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div>
                    <p className="text-lg font-bold">{formatDistance(selectedRoute.distance)}</p>
                    <p className="text-xs text-muted-foreground">Distance</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold">{formatDuration(selectedRoute.duration)}</p>
                    <p className="text-xs text-muted-foreground">Duration</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold">{formatINR(selectedRoute.fuelCost)}</p>
                    <p className="text-xs text-muted-foreground">Fuel</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold">{formatINR(selectedRoute.tollCost)}</p>
                    <p className="text-xs text-muted-foreground">Toll</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t flex items-center justify-between">
                  <p className="font-bold">
                    Total: {formatINR(selectedRoute.fuelCost + selectedRoute.tollCost)}
                  </p>
                  <Button size="sm" data-testid="button-start-navigation">
                    <Navigation className="h-4 w-4 mr-2" />
                    Start
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
