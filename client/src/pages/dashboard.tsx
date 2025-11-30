import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { StatsCard } from "@/components/stats-card";
import { IndiaMap } from "@/components/india-map";
import { WeatherWidget } from "@/components/weather-widget";
import { VoiceAssistant } from "@/components/voice-assistant";
import { useGeolocation } from "@/hooks/use-geolocation";
import { 
  indianCities, 
  nationalHighways, 
  getWeatherForCity,
  formatINR,
  formatDistance,
  formatDuration,
} from "@/lib/india-data";
import {
  Route,
  MapPin,
  Fuel,
  Clock,
  Shield,
  AlertTriangle,
  Navigation,
  TrendingUp,
  Activity,
  ArrowRight,
  Phone,
  History,
  Star,
  Zap,
  Cloud,
  Map,
  Users,
  BarChart3,
  Calendar,
  Save,
  Sparkles,
  Mic,
  UtensilsCrossed,
  CloudRain,
  Locate,
  RefreshCw,
  Navigation2,
  Car,
  Bike,
  Truck,
} from "lucide-react";

export default function Dashboard() {
  const { 
    nearestCity, 
    loading: locationLoading, 
    latitude, 
    longitude, 
    accuracy, 
    detectionMethod, 
    refresh: refreshLocation 
  } = useGeolocation();
  const [weather, setWeather] = useState(getWeatherForCity("New Delhi"));
  const [selectedTab, setSelectedTab] = useState("overview");
  const [currentRecommendationIndex, setCurrentRecommendationIndex] = useState(0);
  const [isRefreshingLocation, setIsRefreshingLocation] = useState(false);
  const [recentSearches, setRecentSearches] = useState<any[]>([]);

  // Load recent searches from localStorage
  useEffect(() => {
    const loadRecentSearches = () => {
      const stored = localStorage.getItem('recentSearches');
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    };
    
    loadRecentSearches();
    
    // Listen for storage changes (when route planner adds new search)
    const handleStorageChange = () => {
      loadRecentSearches();
    };
    
    window.addEventListener('storage', handleStorageChange);
    // Also check periodically in case storage event doesn't fire
    const interval = setInterval(loadRecentSearches, 2000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // AI-curated popular places in India
  const popularPlacesRecommendations = [
    {
      category: "Historical Wonders",
      places: [
        { name: "Taj Mahal", city: "Agra", state: "Uttar Pradesh", description: "Iconic marble monument of love", bestTime: "Oct-Mar", rating: 4.9 },
        { name: "Red Fort", city: "Delhi", state: "Delhi", description: "Mughal era fortress and palace", bestTime: "Oct-Mar", rating: 4.7 },
        { name: "Hawa Mahal", city: "Jaipur", state: "Rajasthan", description: "Palace of Winds with unique architecture", bestTime: "Nov-Feb", rating: 4.6 },
        { name: "Qutub Minar", city: "Delhi", state: "Delhi", description: "World's tallest brick minaret", bestTime: "Oct-Mar", rating: 4.5 },
      ]
    },
    {
      category: "Spiritual Destinations",
      places: [
        { name: "Golden Temple", city: "Amritsar", state: "Punjab", description: "Sacred Sikh shrine in gold", bestTime: "Nov-Mar", rating: 4.9 },
        { name: "Varanasi Ghats", city: "Varanasi", state: "Uttar Pradesh", description: "Ancient spiritual city on Ganges", bestTime: "Oct-Mar", rating: 4.8 },
        { name: "Meenakshi Temple", city: "Madurai", state: "Tamil Nadu", description: "Stunning Dravidian architecture", bestTime: "Oct-Mar", rating: 4.7 },
        { name: "Tirupati Balaji", city: "Tirupati", state: "Andhra Pradesh", description: "Richest temple in the world", bestTime: "Sep-Feb", rating: 4.8 },
      ]
    },
    {
      category: "Natural Beauty",
      places: [
        { name: "Kashmir Valley", city: "Srinagar", state: "Jammu & Kashmir", description: "Paradise on Earth with Dal Lake", bestTime: "Apr-Oct", rating: 4.9 },
        { name: "Goa Beaches", city: "Goa", state: "Goa", description: "Tropical beaches and nightlife", bestTime: "Nov-Feb", rating: 4.7 },
        { name: "Munnar Hills", city: "Munnar", state: "Kerala", description: "Tea plantations and misty mountains", bestTime: "Sep-May", rating: 4.8 },
        { name: "Valley of Flowers", city: "Chamoli", state: "Uttarakhand", description: "UNESCO heritage alpine meadow", bestTime: "Jul-Sep", rating: 4.9 },
      ]
    },
    {
      category: "Adventure Hotspots",
      places: [
        { name: "Leh-Ladakh", city: "Leh", state: "Ladakh", description: "High altitude desert adventure", bestTime: "Jun-Sep", rating: 5.0 },
        { name: "Rishikesh", city: "Rishikesh", state: "Uttarakhand", description: "Yoga capital and river rafting", bestTime: "Sep-Nov, Mar-May", rating: 4.7 },
        { name: "Manali", city: "Manali", state: "Himachal Pradesh", description: "Hill station with skiing and treks", bestTime: "Oct-Jun", rating: 4.6 },
        { name: "Andaman Islands", city: "Port Blair", state: "Andaman & Nicobar", description: "Pristine beaches and scuba diving", bestTime: "Oct-May", rating: 4.8 },
      ]
    },
    {
      category: "Cultural Experiences",
      places: [
        { name: "Mysore Palace", city: "Mysore", state: "Karnataka", description: "Royal palace with grand architecture", bestTime: "Oct-Mar", rating: 4.7 },
        { name: "Hampi Ruins", city: "Hampi", state: "Karnataka", description: "Ancient Vijayanagara empire ruins", bestTime: "Oct-Feb", rating: 4.8 },
        { name: "Khajuraho Temples", city: "Khajuraho", state: "Madhya Pradesh", description: "UNESCO heritage temple sculptures", bestTime: "Oct-Mar", rating: 4.6 },
        { name: "Ajanta Caves", city: "Aurangabad", state: "Maharashtra", description: "Ancient Buddhist cave paintings", bestTime: "Nov-Mar", rating: 4.7 },
      ]
    },
    {
      category: "Modern Marvels",
      places: [
        { name: "Gateway of India", city: "Mumbai", state: "Maharashtra", description: "Iconic waterfront monument", bestTime: "Nov-Feb", rating: 4.5 },
        { name: "Lotus Temple", city: "Delhi", state: "Delhi", description: "Unique lotus-shaped Bahai temple", bestTime: "Oct-Mar", rating: 4.6 },
        { name: "Marina Beach", city: "Chennai", state: "Tamil Nadu", description: "India's longest natural beach", bestTime: "Nov-Feb", rating: 4.4 },
        { name: "Victoria Memorial", city: "Kolkata", state: "West Bengal", description: "Grand white marble memorial", bestTime: "Oct-Mar", rating: 4.6 },
      ]
    },
  ];

  useEffect(() => {
    if (nearestCity) {
      setWeather(getWeatherForCity(nearestCity.name));
    }
  }, [nearestCity]);

  // Rotate recommendations every 3 minutes (180 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRecommendationIndex((prev) => 
        (prev + 1) % popularPlacesRecommendations.length
      );
    }, 180000); // 3 minutes in milliseconds

    return () => clearInterval(interval);
  }, [popularPlacesRecommendations.length]);

  // Handle location refresh
  const handleRefreshLocation = async () => {
    setIsRefreshingLocation(true);
    try {
      await refreshLocation();
    } finally {
      setTimeout(() => setIsRefreshingLocation(false), 1000);
    }
  };

  // Saved routes
  const [savedRoutes, setSavedRoutes] = useState<any[]>([]);

  // Load saved routes from localStorage
  useEffect(() => {
    const loadSavedRoutes = () => {
      const stored = localStorage.getItem('savedRoutes');
      if (stored) {
        setSavedRoutes(JSON.parse(stored));
      }
    };
    
    loadSavedRoutes();
    
    // Listen for storage changes
    const handleStorageChange = () => {
      loadSavedRoutes();
    };
    
    window.addEventListener('storage', handleStorageChange);
    const interval = setInterval(loadSavedRoutes, 2000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // Live traffic alerts
  const [trafficAlerts, setTrafficAlerts] = useState([
    { location: "Delhi-Gurgaon Expressway", severity: "high", message: "Heavy traffic due to construction" },
    { location: "Mumbai-Pune Expressway", severity: "moderate", message: "Moderate congestion near Lonavala" },
    { location: "Bangalore Electronic City", severity: "low", message: "Smooth traffic conditions" },
  ]);

  const quickStats = [
    {
      title: "Active Routes Today",
      value: "1,247",
      subtitle: "Across India",
      icon: Route,
      trend: { value: 12, isPositive: true },
      iconClassName: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Avg. Fuel Cost Saved",
      value: formatINR(856),
      subtitle: "Per trip",
      icon: Fuel,
      trend: { value: 8, isPositive: true },
      iconClassName: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    },
    {
      title: "Avg. Time Saved",
      value: "47 min",
      subtitle: "Per journey",
      icon: Clock,
      trend: { value: 5, isPositive: true },
      iconClassName: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
    },
    {
      title: "Safety Score",
      value: "8.5/10",
      subtitle: "Route average",
      icon: Shield,
      iconClassName: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
    },
  ];

  const popularRoutes = [
    { from: "Delhi", to: "Jaipur", distance: 280, time: "4h 30m", cost: 2850 },
    { from: "Mumbai", to: "Pune", distance: 150, time: "2h 45m", cost: 1650 },
    { from: "Bangalore", to: "Mysore", distance: 145, time: "2h 30m", cost: 1520 },
    { from: "Chennai", to: "Pondicherry", distance: 160, time: "3h", cost: 1780 },
    { from: "Kolkata", to: "Siliguri", distance: 560, time: "9h", cost: 5200 },
  ];

  const mapMarkers = indianCities.slice(0, 8).map(city => ({
    lat: city.lat,
    lng: city.lng,
    label: city.name,
    type: city.isMetro ? "origin" as const : "waypoint" as const,
  }));

  return (
    <div className="space-y-6 p-6">
      {/* Enhanced Header with Live GPS Location */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-6 rounded-2xl bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-orange-950/20 dark:via-background dark:to-blue-950/20 border-2 border-orange-100 dark:border-orange-900/20 shadow-lg">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">Info</h1>
              <p className="text-muted-foreground text-sm">
                Your intelligent travel companion for India
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {/* Live Location Card */}
          {locationLoading ? (
            <Skeleton className="h-20 w-64 rounded-xl" />
          ) : (
            <Card className="border-2 border-green-200 dark:border-green-900/30 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                        detectionMethod === 'gps' 
                          ? 'bg-green-100 dark:bg-green-900/30' 
                          : detectionMethod === 'ip' 
                          ? 'bg-blue-100 dark:bg-blue-900/30' 
                          : 'bg-gray-100 dark:bg-gray-900/30'
                      }`}>
                        {detectionMethod === 'gps' ? (
                          <Navigation2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                        ) : (
                          <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {detectionMethod === 'gps' ? '📍 Live GPS Location' : 
                           detectionMethod === 'ip' ? '🌐 IP-Based Location' : 
                           '📍 Default Location'}
                        </p>
                        <p className="font-bold text-sm">
                          {nearestCity?.name || "New Delhi"}, {nearestCity?.state || "Delhi"}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleRefreshLocation}
                      disabled={isRefreshingLocation}
                      className="h-8 w-8 p-0"
                    >
                      <RefreshCw className={`h-4 w-4 ${
                        isRefreshingLocation ? 'animate-spin' : ''
                      }`} />
                    </Button>
                  </div>
                  {latitude && longitude && (
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>📍 {latitude.toFixed(4)}°, {longitude.toFixed(4)}°</span>
                      {accuracy && detectionMethod === 'gps' && (
                        <Badge variant="secondary" className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                          ±{Math.round(accuracy)}m
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
          <Link href="/planner">
            <Button data-testid="button-plan-route" size="lg" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-xl">
              <Navigation className="h-4 w-4 mr-2" />
              Plan a Route
            </Button>
          </Link>
        </div>
      </div>

      {/* AI-Powered Popular Places Recommendations */}
      <Card className="overflow-hidden border-2 border-purple-100 dark:border-purple-900/20 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">AI Travel Recommendations</CardTitle>
                <CardDescription className="text-xs mt-1">Popular places to visit • Updates every 3 minutes</CardDescription>
              </div>
            </div>
            <Badge variant="secondary" className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
              <Activity className="h-3 w-3 mr-1 animate-pulse" />
              {popularPlacesRecommendations[currentRecommendationIndex].category}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularPlacesRecommendations[currentRecommendationIndex].places.map((place, idx) => (
              <Card key={idx} className="group hover:shadow-lg transition-all duration-300 hover:scale-105 border-purple-100 dark:border-purple-900/20 overflow-hidden">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-purple-900 dark:text-purple-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {place.name}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <MapPin className="h-3 w-3" />
                          {place.city}, {place.state}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-100 dark:bg-amber-900/30 px-2 py-1 rounded-full">
                        <Star className="h-3 w-3 text-amber-600 dark:text-amber-400 fill-amber-600 dark:fill-amber-400" />
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">{place.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {place.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        Best: {place.bestTime}
                      </div>
                      <Link href={`/planner?to=${encodeURIComponent(place.city)}`}>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                        >
                          Plan Route
                          <ArrowRight className="h-3 w-3 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Category Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6 pt-4 border-t">
            {popularPlacesRecommendations.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentRecommendationIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentRecommendationIndex 
                    ? 'w-8 bg-purple-600' 
                    : 'w-2 bg-purple-300 hover:bg-purple-400'
                }`}
                aria-label={`View ${popularPlacesRecommendations[idx].category}`}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Dashboard Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">\n        <TabsList className="grid w-full grid-cols-5">\n          <TabsTrigger value="overview">\n            <Map className="h-4 w-4 mr-2" />\n            Overview
          </TabsTrigger>
          <TabsTrigger value="recent">
            <History className="h-4 w-4 mr-2" />
            Recent
          </TabsTrigger>
          <TabsTrigger value="saved">
            <Star className="h-4 w-4 mr-2" />
            Saved
          </TabsTrigger>
          <TabsTrigger value="voice">
            <Mic className="h-4 w-4 mr-2" />
            Voice Agent
          </TabsTrigger>
          <TabsTrigger value="traffic">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Live Traffic
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2 overflow-visible">
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
                <CardTitle>India Coverage Map</CardTitle>
                <Badge variant="secondary">
                  <Activity className="h-3 w-3 mr-1" />
                  Live
                </Badge>
              </CardHeader>
              <CardContent>
                <IndiaMap
                  markers={mapMarkers}
                  className="h-[400px]"
                  zoom={5}
                />
                <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span>Metro Cities</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-blue-500" />
                    <span>Major Cities</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <span>Services</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <WeatherWidget
                weather={weather}
                cityName={nearestCity?.name || "New Delhi"}
              />

              <Card className="overflow-visible">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link href="/planner">
                    <Button variant="outline" className="w-full justify-start">
                      <Navigation className="h-4 w-4 mr-2" />
                      Plan New Route
                    </Button>
                  </Link>
                  <Link href="/emergency">
                    <Button variant="outline" className="w-full justify-start">
                      <Phone className="h-4 w-4 mr-2" />
                      Emergency Contacts
                    </Button>
                  </Link>
                  <Link href="/essentials">
                    <Button variant="outline" className="w-full justify-start">
                      <MapPin className="h-4 w-4 mr-2" />
                      Find Services
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="overflow-visible">
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
                <CardTitle className="text-base">Popular Routes</CardTitle>
                <Link href="/planner">
                  <Button variant="ghost" size="sm">
                    View All
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {popularRoutes.map((route, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover-elevate cursor-pointer"
                      data-testid={`popular-route-${i}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <Route className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {route.from} → {route.to}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDistance(route.distance)} • {route.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatINR(route.cost)}</p>
                        <p className="text-xs text-muted-foreground">Est. cost</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-visible">
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
                <CardTitle className="text-base">National Highways</CardTitle>
                <Badge variant="outline">{nationalHighways.length} Major Routes</Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {nationalHighways.slice(0, 5).map((nh, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      data-testid={`highway-${nh.number}`}
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="font-mono">
                          {nh.number}
                        </Badge>
                        <div>
                          <p className="font-medium text-sm">{nh.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {nh.startCity} → {nh.endCity}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-sm">{formatDistance(nh.length)}</p>
                        <p className="text-xs text-muted-foreground">
                          {nh.states.length} states
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Recent Route Searches
              </CardTitle>
              <CardDescription>
                Your recently planned routes from Route Planner
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recentSearches.length === 0 ? (
                <div className="text-center py-8">
                  <History className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground mb-2">No recent searches yet</p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Plan a route to see your search history here
                  </p>
                  <Link href="/planner">
                    <Button size="sm" className="bg-gradient-to-r from-orange-500 to-blue-600">
                      <Route className="h-4 w-4 mr-2" />
                      Plan Your First Route
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentSearches.map((search, i) => {
                    const timeAgo = new Date(search.timestamp);
                    const now = new Date();
                    const diffMs = now.getTime() - timeAgo.getTime();
                    const diffMins = Math.floor(diffMs / 60000);
                    const diffHours = Math.floor(diffMins / 60);
                    const diffDays = Math.floor(diffHours / 24);
                    
                    let timeDisplay = '';
                    if (diffMins < 1) timeDisplay = 'Just now';
                    else if (diffMins < 60) timeDisplay = `${diffMins} min ago`;
                    else if (diffHours < 24) timeDisplay = `${diffHours}h ago`;
                    else if (diffDays === 1) timeDisplay = 'Yesterday';
                    else timeDisplay = `${diffDays} days ago`;
                    
                    return (
                      <div
                        key={search.id}
                        className="flex items-center justify-between p-4 rounded-xl border-2 border-muted hover:border-primary/50 hover:bg-accent/50 transition-all cursor-pointer group"
                        onClick={() => {
                          window.location.href = `/planner?from=${encodeURIComponent(search.origin.name)}&to=${encodeURIComponent(search.destination.name)}`;
                        }}
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-blue-500 shadow-md">
                            <Route className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-semibold text-sm truncate">
                                {search.origin.name}
                              </p>
                              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                              <p className="font-semibold text-sm truncate">
                                {search.destination.name}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {formatDistance(search.distance)}
                              </span>
                              <span className="flex items-center gap-1">
                                {search.vehicleType === 'car' && <Car className="h-3 w-3" />}
                                {search.vehicleType === 'bike' && <Bike className="h-3 w-3" />}
                                {search.vehicleType === 'truck' && <Truck className="h-3 w-3" />}
                                {search.vehicleType.charAt(0).toUpperCase() + search.vehicleType.slice(1)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {timeDisplay}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="group-hover:bg-primary/10">
                            {search.origin.state}
                          </Badge>
                          <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              {recentSearches.length > 0 && (
                <div className="mt-4 pt-4 border-t">
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => {
                      if (confirm('Clear all recent searches?')) {
                        localStorage.removeItem('recentSearches');
                        setRecentSearches([]);
                      }
                    }}
                  >
                    Clear History
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="saved" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-500" />
                Saved Routes
              </CardTitle>
              <CardDescription>
                Your favorite routes saved from Route Planner
              </CardDescription>
            </CardHeader>
            <CardContent>
              {savedRoutes.length === 0 ? (
                <div className="text-center py-8">
                  <Star className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground mb-2">No saved routes yet</p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Save your favorite routes from the Route Planner
                  </p>
                  <Link href="/planner">
                    <Button size="sm" className="bg-gradient-to-r from-orange-500 to-blue-600">
                      <Route className="h-4 w-4 mr-2" />
                      Go to Route Planner
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedRoutes.map((route, i) => {
                    const timeAgo = new Date(route.timestamp);
                    const now = new Date();
                    const diffDays = Math.floor((now.getTime() - timeAgo.getTime()) / (1000 * 60 * 60 * 24));
                    
                    let savedDate = '';
                    if (diffDays === 0) savedDate = 'Today';
                    else if (diffDays === 1) savedDate = 'Yesterday';
                    else savedDate = `${diffDays} days ago`;

                    return (
                      <div
                        key={route.id}
                        className="relative group p-4 rounded-xl border-2 border-amber-200 dark:border-amber-900/30 bg-gradient-to-br from-amber-50/50 to-yellow-50/50 dark:from-amber-950/10 dark:to-yellow-950/10 hover:border-amber-400 dark:hover:border-amber-700 hover:shadow-lg transition-all cursor-pointer"
                        onClick={() => {
                          window.location.href = `/planner?from=${encodeURIComponent(route.origin.name)}&to=${encodeURIComponent(route.destination.name)}`;
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shadow-md shrink-0">
                            <Star className="h-6 w-6 text-white fill-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-bold text-sm truncate">
                                {route.origin.name}
                              </p>
                              <ArrowRight className="h-4 w-4 text-amber-600 shrink-0" />
                              <p className="font-bold text-sm truncate">
                                {route.destination.name}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {formatDistance(route.distance)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatDuration(route.duration)}
                              </span>
                              <span className="flex items-center gap-1">
                                {route.vehicleType === 'car' && <Car className="h-3 w-3" />}
                                {route.vehicleType === 'bike' && <Bike className="h-3 w-3" />}
                                {route.vehicleType === 'truck' && <Truck className="h-3 w-3" />}
                                {route.vehicleType.charAt(0).toUpperCase() + route.vehicleType.slice(1)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="secondary" className="text-xs">
                                {route.routeName}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {formatINR(route.fuelCost)}
                              </Badge>
                              {route.tollCost && route.tollCost > 0 && (
                                <Badge variant="outline" className="text-xs">
                                  Toll: {formatINR(route.tollCost)}
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground ml-auto">
                                Saved {savedDate}
                              </span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm('Remove this saved route?')) {
                                const updated = savedRoutes.filter((r) => r.id !== route.id);
                                localStorage.setItem('savedRoutes', JSON.stringify(updated));
                                setSavedRoutes(updated);
                              }
                            }}
                          >
                            ✕
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              {savedRoutes.length > 0 && (
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <Link href="/planner">
                    <Button variant="outline" className="w-full">
                      <Route className="h-4 w-4 mr-2" />
                      Plan New Route
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      if (confirm('Clear all saved routes?')) {
                        localStorage.removeItem('savedRoutes');
                        setSavedRoutes([]);
                      }
                    }}
                  >
                    Clear All
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voice" className="space-y-4">
          <VoiceAssistant />
        </TabsContent>

        <TabsContent value="traffic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Live Traffic Alerts
              </CardTitle>
              <CardDescription>
                Real-time traffic updates across major routes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trafficAlerts.map((alert, i) => {
                  const severityConfig = {
                    high: { color: 'bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-800', icon: 'bg-red-500', text: 'text-red-900 dark:text-red-100' },
                    moderate: { color: 'bg-yellow-100 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800', icon: 'bg-yellow-500', text: 'text-yellow-900 dark:text-yellow-100' },
                    low: { color: 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800', icon: 'bg-green-500', text: 'text-green-900 dark:text-green-100' },
                  }[alert.severity];

                  return (
                    <div
                      key={i}
                      className={`flex items-start gap-3 p-4 rounded-lg border ${severityConfig.color}`}
                    >
                      <div className={`h-3 w-3 rounded-full ${severityConfig.icon} mt-1`} />
                      <div className="flex-1">
                        <p className={`font-medium ${severityConfig.text}`}>{alert.location}</p>
                        <p className={`text-sm mt-1 ${severityConfig.text}`}>{alert.message}</p>
                      </div>
                      <Badge variant="outline" className="capitalize">{alert.severity}</Badge>
                    </div>
                  );
                })}
              </div>
              <Link href="/planner">
                <Button variant="default" className="w-full mt-4">
                  <Navigation className="h-4 w-4 mr-2" />
                  Plan Route with Traffic
                </Button>
              </Link>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="grid gap-6 lg:grid-cols-2 mt-6">
        <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Quick Emergency
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <a href="tel:100">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Phone className="h-4 w-4 mr-2 text-blue-500" />
                    Police: 100
                  </Button>
                </a>
                <a href="tel:108">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Phone className="h-4 w-4 mr-2 text-red-500" />
                    Ambulance: 108
                  </Button>
                </a>
                <a href="tel:1033">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Phone className="h-4 w-4 mr-2 text-amber-500" />
                    Highway: 1033
                  </Button>
                </a>
                <a href="tel:101">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Phone className="h-4 w-4 mr-2 text-orange-500" />
                    Fire: 101
                  </Button>
                </a>
              </div>
              <Link href="/emergency">
                <Button variant="destructive" className="w-full" data-testid="button-emergency">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Emergency Panel
                </Button>
              </Link>
            </CardContent>
          </Card>

        <Card className="overflow-visible">
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className="text-base">Popular Routes</CardTitle>
            <Link href="/planner">
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {popularRoutes.map((route, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover-elevate cursor-pointer"
                  data-testid={`popular-route-${i}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Route className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {route.from} → {route.to}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatDistance(route.distance)} • {route.time}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatINR(route.cost)}</p>
                    <p className="text-xs text-muted-foreground">Est. cost</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-visible bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20">
                <Zap className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold">AI-Powered Route Intelligence</h3>
                <p className="text-muted-foreground">
                  Get smart recommendations based on real-time traffic, weather, and safety data
                </p>
              </div>
            </div>
            <Link href="/planner">
              <Button size="lg" data-testid="button-try-ai-planner">
                Try AI Planner
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
