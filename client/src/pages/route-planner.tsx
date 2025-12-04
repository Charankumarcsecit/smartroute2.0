import { useState, useMemo, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IndiaMap } from "@/components/india-map";
import { GooglePlaceSearch } from "@/components/google-place-search";
import { GoogleMap } from "@/components/google-map";
import { RouteCard } from "@/components/route-card";
import { TurnByTurnDirections } from "@/components/turn-by-turn-directions";
import { EnhancedRouteInfo } from "@/components/enhanced-route-info";
import { WeatherWidget } from "@/components/weather-widget";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  generateRouteOptions,
  getWeatherForCity,
  calculateDistance,
  formatDistance,
  formatDuration,
  formatINR,
  indianCities,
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
  Route,
  AlertTriangle,
  Shield,
  RefreshCw,
  Loader2,
  Sparkles,
  Star,
  CheckCircle2,
} from "lucide-react";

export default function RoutePlanner() {
  const { nearestCity, loading: locationLoading, refresh: refreshLocation } = useGeolocation();
  const { toast } = useToast();
  const [location] = useLocation();
  
  const [origin, setOrigin] = useState<IndianCity | null>(null);
  const [destination, setDestination] = useState<IndianCity | null>(null);
  const [vehicleType, setVehicleType] = useState("car");
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);
  const [routeOptions, setRouteOptions] = useState<RouteOption[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  // Parse URL parameters for auto-fill
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');
    
    if (toParam) {
      // Find the city in indianCities array
      const destinationCity = indianCities.find(city => 
        city.name.toLowerCase() === toParam.toLowerCase()
      );
      if (destinationCity) {
        setDestination(destinationCity);
      }
    }
    
    if (fromParam) {
      const originCity = indianCities.find(city => 
        city.name.toLowerCase() === fromParam.toLowerCase()
      );
      if (originCity) {
        setOrigin(originCity);
      }
    }
  }, [location]);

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
      
      // Use the routes from the backend (Google Maps data)
      const backendRoutes: RouteOption[] = [];
      
      if (data.bestRoute) {
        backendRoutes.push(data.bestRoute);
        setSelectedRoute(data.bestRoute);
      }
      
      if (data.alternateRoutes && data.alternateRoutes.length > 0) {
        backendRoutes.push(...data.alternateRoutes);
      }
      
      // Update route options with real Google Maps data
      if (backendRoutes.length > 0) {
        setRouteOptions(backendRoutes);
      }
      
      toast({
        title: "Route Analysis Complete",
        description: "AI has analyzed your route options with real-time data.",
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
        description: "Please select both origin and destination.",
        variant: "destructive",
      });
      return;
    }

    if (origin.lat === destination.lat && origin.lng === destination.lng) {
      toast({
        title: "Invalid Route",
        description: "Origin and destination cannot be the same.",
        variant: "destructive",
      });
      return;
    }

    // Clear previous routes while loading
    setRouteOptions([]);
    setSelectedRoute(null);
    setAiAnalysis(null);
    
    // Save to recent searches
    const recentSearch = {
      id: Date.now(),
      origin: origin,
      destination: destination,
      vehicleType: vehicleType,
      timestamp: new Date().toISOString(),
      distance: calculateDistance(origin.lat, origin.lng, destination.lat, destination.lng),
    };
    
    const existingRecents = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    const updatedRecents = [recentSearch, ...existingRecents].slice(0, 10); // Keep only last 10
    localStorage.setItem('recentSearches', JSON.stringify(updatedRecents));
    
    // Fetch real routes from Google Maps API via backend
    analyzeRouteMutation.mutate({ origin, destination, vehicleType });
  };

  const handleStartNavigation = (routeToNavigate?: RouteOption) => {
    if (!origin || !destination) {
      toast({
        title: "Select Route First",
        description: "Please plan a route before starting navigation.",
        variant: "destructive",
      });
      return;
    }

    const targetRoute = routeToNavigate || selectedRoute;

    if (!targetRoute) {
      handlePlanRoute();
      return;
    }

    setIsNavigating(true);
    
    // Build waypoints from the route's waypoints (exclude first and last which are origin/destination)
    const waypoints = targetRoute.waypoints
      .slice(1, -1) // Remove origin and destination
      .map(wp => `${wp.lat},${wp.lng}`)
      .join('|');
    
    // Open Google Maps with specific waypoints for this route
    let googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=driving`;
    
    if (waypoints) {
      googleMapsUrl += `&waypoints=${encodeURIComponent(waypoints)}`;
    }
    
    window.open(googleMapsUrl, '_blank');
    
    toast({
      title: "Navigation Started",
      description: `Opened ${targetRoute.name} from ${origin.name} to ${destination.name} in Google Maps`,
    });

    setTimeout(() => setIsNavigating(false), 1000);
  };

  const handleSaveRoute = () => {
    if (!origin || !destination || !selectedRoute) {
      toast({
        title: "Cannot Save",
        description: "Please plan a route first before saving.",
        variant: "destructive",
      });
      return;
    }

    const savedRoute = {
      id: Date.now(),
      origin: origin,
      destination: destination,
      vehicleType: vehicleType,
      timestamp: new Date().toISOString(),
      distance: selectedRoute.distance,
      duration: selectedRoute.duration,
      fuelCost: selectedRoute.fuelCost,
      tollCost: selectedRoute.tollCost,
      routeName: selectedRoute.name,
      highway: selectedRoute.highway,
    };

    const existingSaved = JSON.parse(localStorage.getItem('savedRoutes') || '[]');
    
    // Check if route already exists
    const isDuplicate = existingSaved.some((route: any) => 
      route.origin.name === origin.name && 
      route.destination.name === destination.name &&
      route.vehicleType === vehicleType
    );

    if (isDuplicate) {
      toast({
        title: "Already Saved",
        description: "This route is already in your saved routes.",
      });
      return;
    }

    const updatedSaved = [savedRoute, ...existingSaved];
    localStorage.setItem('savedRoutes', JSON.stringify(updatedSaved));

    toast({
      title: "Route Saved!",
      description: `${origin.name} → ${destination.name} added to saved routes.`,
    });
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
        {/* Enhanced Header */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-blue-950/20 dark:via-background dark:to-purple-950/20 border-2 border-blue-100 dark:border-blue-900/20 shadow-lg">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Route className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Route Planner</h1>
              <p className="text-sm text-muted-foreground">
                AI-powered journey planning
              </p>
            </div>
          </div>
        </div>

        <Card className="overflow-visible shadow-lg border-2 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-4 space-y-4">
            <GooglePlaceSearch
              value={origin}
              onChange={setOrigin}
              label="From"
              placeholder="Search origin place..."
              showLocationButton
              onUseCurrentLocation={() => {
                refreshLocation();
                if (nearestCity) setOrigin(nearestCity);
              }}
              currentLocationCity={nearestCity}
            />

            <div className="flex justify-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                <ArrowDown className="h-5 w-5 text-white" />
              </div>
            </div>

            <GooglePlaceSearch
              value={destination}
              onChange={setDestination}
              label="To"
              placeholder="Search destination place..."
            />

            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Vehicle Type
              </label>
              <Select value={vehicleType} onValueChange={setVehicleType}>
                <SelectTrigger data-testid="select-vehicle" className="border-2 hover:border-blue-300 transition-all duration-300">
                  <SelectValue placeholder="Select vehicle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="car" className="cursor-pointer">
                    <div className="flex items-center gap-2">
                      <Car className="h-4 w-4 text-blue-600" />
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
                onSelect={() => {
                  setSelectedRoute(route);
                  setSelectedRouteIndex(index);
                }}
                onNavigate={handleStartNavigation}
                compact
              />
            ))}
          </div>
        )}

        {selectedRoute && selectedRoute.steps && selectedRoute.steps.length > 0 && (
          <TurnByTurnDirections steps={selectedRoute.steps} />
        )}

        {selectedRoute && (
          <EnhancedRouteInfo route={selectedRoute} />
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

      <div className="flex-1 relative min-h-0">
        {/* Use Google Maps for better visualization */}
        <div className="absolute inset-0 rounded-lg overflow-hidden">
          <GoogleMap
            origin={origin}
            destination={destination}
            routes={routeOptions.map(route => ({
              polyline: route.googlePolyline,
              steps: route.steps
            }))}
            selectedRouteIndex={selectedRouteIndex}
            showTraffic={true}
          />
        </div>

        {selectedRoute && (
          <div className="absolute bottom-6 left-6 right-6 lg:left-6 lg:right-auto lg:w-[420px] z-10">
            <Card className="shadow-2xl border-2 backdrop-blur-sm bg-background/95">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <Route className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-semibold text-base">{selectedRoute.name}</span>
                  </div>
                  <Badge 
                    variant={selectedRoute.safetyScore >= 8 ? "default" : "secondary"}
                    className="text-xs"
                  >
                    Safety: {selectedRoute.safetyScore}/10
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-lg font-bold text-foreground">{formatDistance(selectedRoute.distance)}</p>
                    <p className="text-xs text-muted-foreground">Distance</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-lg font-bold text-foreground">{formatDuration(selectedRoute.duration)}</p>
                    <p className="text-xs text-muted-foreground">Duration</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-lg font-bold text-foreground">{formatINR(selectedRoute.fuelCost)}</p>
                    <p className="text-xs text-muted-foreground">Fuel</p>
                  </div>
                </div>
                {selectedRoute.tollCost !== null && selectedRoute.tollCost !== undefined && selectedRoute.tollCost > 0 && (
                  <div className="mb-4 p-2 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-amber-900 dark:text-amber-100 font-medium">Toll Cost:</span>
                      <span className="text-amber-900 dark:text-amber-100 font-bold">{formatINR(selectedRoute.tollCost)}</span>
                    </div>
                  </div>
                )}
                <div className="pt-3 border-t">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-muted-foreground">Total Trip Cost</span>
                    <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {formatINR(selectedRoute.fuelCost + (selectedRoute.tollCost || 0))}
                    </p>
                  </div>
                  {(selectedRoute.tollCost === null || selectedRoute.tollCost === 0) && (
                    <p className="text-xs text-green-600 dark:text-green-400 mb-3 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      No toll charges on this route
                    </p>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      variant="outline"
                      size="sm" 
                      onClick={handleSaveRoute}
                      className="w-full"
                    >
                      <Star className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={() => handleStartNavigation(selectedRoute)}
                      disabled={isNavigating}
                      data-testid="button-start-navigation"
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      {isNavigating ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Starting...
                        </>
                      ) : (
                        <>
                          <Navigation className="h-4 w-4 mr-2" />
                          Navigate
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
