import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { GooglePlaceSearch } from "@/components/google-place-search";
import { useGeolocation } from "@/hooks/use-geolocation";
import {
  mockEssentialServices,
  serviceTypes,
  calculateDistance,
  formatDistance,
  indianCities,
} from "@/lib/india-data";
import type { EssentialService } from "@shared/schema";
import type { IndianCity } from "@shared/schema";
import {
  Fuel,
  Hospital,
  Landmark,
  Zap,
  UtensilsCrossed,
  Coffee,
  Search,
  MapPin,
  Phone,
  Star,
  Clock,
  Navigation,
  ChevronRight,
  Loader2,
  AlertCircle,
  Plane,
  Train,
  Bus,
  Car,
  Hotel,
  Home,
  Building,
  ShoppingBag,
  CreditCard,
  Banknote,
  DollarSign,
  ShoppingCart,
  Store,
  Building2,
  Camera,
  Mountain,
  Trees,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Category definitions for better organization
const essentialCategories = [
  { 
    id: 'transportation', 
    name: '🚆 Transportation', 
    color: 'from-sky-500 to-indigo-600',
    types: ['airport', 'railway', 'busstand', 'taxi']
  },
  { 
    id: 'accommodation', 
    name: '🏨 Accommodation', 
    color: 'from-purple-500 to-fuchsia-600',
    types: ['hotel', 'hostel', 'homestay', 'resort']
  },
  { 
    id: 'food', 
    name: '🍽️ Food & Dining', 
    color: 'from-orange-500 to-amber-600',
    types: ['restaurant', 'cafe', 'streetfood']
  },
  { 
    id: 'emergency', 
    name: '🚨 Emergency', 
    color: 'from-red-500 to-pink-600',
    types: ['hospital', 'clinic', 'police', 'pharmacy']
  },
  { 
    id: 'finance', 
    name: '💰 Finance', 
    color: 'from-green-500 to-emerald-600',
    types: ['atm', 'bank', 'exchange']
  },
  { 
    id: 'shopping', 
    name: '🛍️ Shopping', 
    color: 'from-lime-500 to-green-600',
    types: ['supermarket', 'localstore', 'mall']
  },
  { 
    id: 'tourist', 
    name: '🎭 Attractions', 
    color: 'from-red-500 to-orange-600',
    types: ['monument', 'museum', 'park', 'adventure']
  },
  { 
    id: 'fuel', 
    name: '⛽ Fuel', 
    color: 'from-blue-500 to-cyan-600',
    types: ['petrol', 'ev']
  },
];

const iconMap: Record<string, any> = {
  // Transportation
  Plane,
  Train,
  Bus,
  Car,
  // Fuel
  Fuel,
  // Medical
  Hospital,
  // Accommodation
  Hotel,
  Home,
  Building,
  // Food
  UtensilsCrossed,
  Coffee,
  // Finance
  CreditCard,
  Banknote,
  DollarSign,
  // Shopping
  ShoppingCart,
  Store,
  Building2,
  // Tourist
  Landmark,
  Camera,
  Mountain,
  Trees,
  // Others
  Zap,
  MapPin,
};

const tabColors: Record<string, { gradient: string, icon: string }> = {
  // Transportation
  airport: { gradient: "from-sky-500 to-sky-600", icon: "text-sky-600" },
  railway: { gradient: "from-indigo-500 to-indigo-600", icon: "text-indigo-600" },
  busstand: { gradient: "from-blue-500 to-blue-600", icon: "text-blue-600" },
  taxi: { gradient: "from-cyan-500 to-cyan-600", icon: "text-cyan-600" },
  // Fuel
  petrol: { gradient: "from-blue-500 to-blue-600", icon: "text-blue-600" },
  // Medical
  hospital: { gradient: "from-red-500 to-red-600", icon: "text-red-600" },
  clinic: { gradient: "from-pink-500 to-pink-600", icon: "text-pink-600" },
  police: { gradient: "from-slate-500 to-slate-600", icon: "text-slate-600" },
  pharmacy: { gradient: "from-rose-500 to-rose-600", icon: "text-rose-600" },
  // Accommodation
  hotel: { gradient: "from-purple-500 to-purple-600", icon: "text-purple-600" },
  hostel: { gradient: "from-violet-500 to-violet-600", icon: "text-violet-600" },
  homestay: { gradient: "from-fuchsia-500 to-fuchsia-600", icon: "text-fuchsia-600" },
  resort: { gradient: "from-purple-600 to-purple-700", icon: "text-purple-700" },
  // Food
  restaurant: { gradient: "from-orange-500 to-orange-600", icon: "text-orange-600" },
  cafe: { gradient: "from-amber-500 to-amber-600", icon: "text-amber-600" },
  streetfood: { gradient: "from-yellow-500 to-yellow-600", icon: "text-yellow-600" },
  // Finance
  atm: { gradient: "from-green-500 to-green-600", icon: "text-green-600" },
  bank: { gradient: "from-emerald-500 to-emerald-600", icon: "text-emerald-600" },
  exchange: { gradient: "from-teal-500 to-teal-600", icon: "text-teal-600" },
  // Shopping
  supermarket: { gradient: "from-lime-500 to-lime-600", icon: "text-lime-600" },
  localstore: { gradient: "from-green-600 to-green-700", icon: "text-green-700" },
  mall: { gradient: "from-emerald-600 to-emerald-700", icon: "text-emerald-700" },
  // Tourist
  attraction: { gradient: "from-red-500 to-orange-500", icon: "text-red-600" },
  monument: { gradient: "from-amber-600 to-amber-700", icon: "text-amber-700" },
  museum: { gradient: "from-brown-500 to-brown-600", icon: "text-amber-800" },
  park: { gradient: "from-green-500 to-green-700", icon: "text-green-700" },
  adventure: { gradient: "from-orange-600 to-red-600", icon: "text-orange-700" },
};

export default function Essentials() {
  const { nearestCity, latitude, longitude, loading: locationLoading, detectionMethod, refresh, error: locationError } = useGeolocation();
  const [activeTab, setActiveTab] = useState("airport");
  const [searchedPlace, setSearchedPlace] = useState<IndianCity | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [maxDistance, setMaxDistance] = useState([100]);
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [showGPSPrompt, setShowGPSPrompt] = useState(false);

  // Check if GPS is being used and show prompt if not
  useEffect(() => {
    if (!locationLoading && detectionMethod !== 'gps') {
      setShowGPSPrompt(true);
    } else {
      setShowGPSPrompt(false);
    }
  }, [locationLoading, detectionMethod]);

  // Use searched place coordinates if available, otherwise current location
  const userLat = searchedPlace?.lat || latitude || nearestCity?.lat || 28.6139;
  const userLng = searchedPlace?.lng || longitude || nearestCity?.lng || 77.2090;
  
  // Get location name for display
  const currentLocationName = searchedPlace?.name || nearestCity?.name || 'Current Location';

  // Log location changes for debugging
  useEffect(() => {
    console.log('📍 Location updated:', {
      searchedPlace: searchedPlace?.name,
      userLat,
      userLng,
      activeTab,
      maxDistance: maxDistance[0]
    });
  }, [searchedPlace, userLat, userLng, activeTab, maxDistance]);

  // Fetch services from API based on location and active tab
  const { data: apiServices, isLoading, error, refetch } = useQuery<any[]>({
    queryKey: ['/api/services', activeTab, userLat, userLng, maxDistance[0]],
    queryFn: async () => {
      const params = new URLSearchParams({
        type: activeTab,
        lat: userLat.toString(),
        lng: userLng.toString(),
        maxDistance: maxDistance[0].toString(),
      });
      console.log('🔍 Fetching services:', {
        type: activeTab,
        lat: userLat,
        lng: userLng,
        maxDistance: maxDistance[0],
        searchedPlace: searchedPlace?.name
      });
      const response = await fetch(`/api/services?${params}`);
      if (!response.ok) throw new Error('Failed to fetch services');
      const data = await response.json();
      console.log('✅ Received services:', data.length, 'places');
      return data;
    },
    enabled: !locationLoading && !!activeTab,
    staleTime: 0, // Disable cache to ensure fresh data
    refetchOnWindowFocus: false,
  });

  // Use API data if available, otherwise fallback to mock data
  const allServices = useMemo(() => {
    if (apiServices && apiServices.length > 0) {
      return apiServices.map(s => ({
        ...s,
        isOpen: s.isOpen ?? true,
      }));
    }
    return mockEssentialServices
      .filter(s => s.type === activeTab)
      .map(s => ({
        ...s,
        id: s.id || 0,
        isOpen: true,
      }));
  }, [apiServices, activeTab]);

  const filteredServices = useMemo(() => {
    // API already filters by type and distance, just add calculated distances
    return allServices
      .map((service) => ({
        ...service,
        distance: service.distance || calculateDistance(userLat, userLng, service.lat, service.lng),
      }))
      .sort((a, b) => a.distance - b.distance);
  }, [allServices, userLat, userLng]);

  const serviceCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    serviceTypes.forEach(type => {
      counts[type.id] = allServices.filter(s => s.type === type.id).length;
    });
    return counts;
  }, [allServices]);

  const mapMarkers = useMemo(() => {
    const markers = filteredServices.map((service) => ({
      lat: service.lat,
      lng: service.lng,
      label: service.name,
      type: "service" as const,
    }));
    
    markers.unshift({
      lat: userLat,
      lng: userLng,
      label: "Your Location",
      type: "origin" as const,
    });
    
    return markers;
  }, [filteredServices, userLat, userLng]);

  const getServiceIcon = (type: string) => {
    const serviceType = serviceTypes.find((s) => s.id === type);
    const IconComponent = iconMap[serviceType?.icon || "MapPin"] || MapPin;
    return IconComponent;
  };

  const renderStars = (rating: number | null | undefined) => {
    if (!rating) return null;
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "h-3 w-3",
              star <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground"
            )}
          />
        ))}
        <span className="text-xs text-muted-foreground ml-1">
          {rating.toFixed(1)}
        </span>
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-4rem)] overflow-hidden">
      <div className="h-full overflow-y-auto">
        <div className="max-w-7xl mx-auto p-4 space-y-4">
          {/* Enhanced Header */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-green-950/20 dark:via-background dark:to-blue-950/20 border border-green-100 dark:border-green-900/20">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center shadow-lg">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Essentials</h1>
                <p className="text-sm text-muted-foreground">
                  Search any place in India & find services
                </p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            {/* Location Indicator */}
            <Card className="bg-gradient-to-br from-primary/5 to-blue-500/5 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 shadow-md shrink-0">
                    {locationLoading ? (
                      <Loader2 className="h-5 w-5 text-white animate-spin" />
                    ) : (
                      <MapPin className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    {locationLoading ? (
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    ) : (
                      <>
                        <p className="font-medium text-sm leading-tight">
                          {nearestCity?.name || "Unknown Location"}
                          {nearestCity?.state && `, ${nearestCity.state}`}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs h-5 px-2">
                            {detectionMethod === 'gps' ? '📍 GPS' : 
                             detectionMethod === 'ip' ? '🌐 IP' : 
                             '📌 Default'}
                          </Badge>
                          {latitude && longitude && (
                            <span className="text-xs text-muted-foreground">
                              {latitude.toFixed(4)}, {longitude.toFixed(4)}
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={refresh}
                    disabled={locationLoading}
                    className="shrink-0 h-9 w-9 p-0"
                  >
                    <Navigation className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* GPS Prompt Alert */}
            {showGPSPrompt && (
              <Card className="lg:col-span-2 border-amber-500/50 bg-amber-50 dark:bg-amber-950/20">
                <CardContent className="p-4 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-amber-900 dark:text-amber-100">
                      {detectionMethod === 'ip' ? '⚠️ Approximate Location' : 'Enable GPS'}
                    </p>
                    <p className="text-xs text-amber-800 dark:text-amber-200 mt-1">
                      {detectionMethod === 'ip' ? (
                        <span>Using IP location: <strong>{nearestCity?.name}</strong>. Enable GPS for accuracy.</span>
                      ) : (
                        <span>Using default location. Enable GPS for better results.</span>
                      )}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Distance Slider */}
            <Card className={showGPSPrompt ? "" : "lg:col-span-2"}>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Distance Range</span>
                    <Badge variant="secondary" className="text-xs">
                      Within {maxDistance[0]} km
                    </Badge>
                  </div>
                  <Slider
                    value={maxDistance}
                    onValueChange={setMaxDistance}
                    max={200}
                    min={5}
                    step={5}
                    data-testid="slider-distance"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search Location */}
          <Card>
            <CardContent className="p-4 space-y-3">
              <label className="text-sm font-medium flex items-center gap-2">
                <Search className="h-4 w-4" />
                Search Location in India
              </label>
              <GooglePlaceSearch
                value={searchedPlace}
                onChange={(place) => {
                  setSearchedPlace(place);
                }}
                placeholder="Search any place in India (e.g., Delhi, Connaught Place)..."
                className="w-full"
              />
              {searchedPlace && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <MapPin className="h-4 w-4 text-blue-600 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-blue-900 dark:text-blue-100 truncate">
                        {searchedPlace.name}
                      </p>
                      <p className="text-xs text-blue-700 dark:text-blue-300">
                        Showing services within {maxDistance[0]} km
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSearchedPlace(null)}
                    className="h-8 px-3 text-xs hover:bg-blue-200/50 dark:hover:bg-blue-900/50 shrink-0"
                  >
                    Clear
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {!searchedPlace && filteredServices.length === 0 && !isLoading && (
            <Alert className="border-purple-500/50 bg-purple-50 dark:bg-purple-950/20">
              <Search className="h-4 w-4 text-purple-600" />
              <AlertTitle className="text-purple-900 dark:text-purple-100 text-sm font-semibold">
                💡 Quick Search Suggestions
              </AlertTitle>
              <AlertDescription className="text-purple-800 dark:text-purple-200">
                <div className="flex flex-wrap gap-2 mt-2">
                  {['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'].map(cityName => {
                    const city = indianCities.find(c => c.name === cityName);
                    return city ? (
                      <Button
                        key={cityName}
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs px-3 bg-white dark:bg-purple-900/20 border-purple-200"
                        onClick={() => setSearchedPlace(city)}
                      >
                        {cityName}
                      </Button>
                    ) : null;
                  })}
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Category Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <div className="border rounded-lg bg-muted/30 p-1">
              <TabsList className="w-full h-auto grid grid-cols-2 lg:grid-cols-4 gap-1 bg-transparent p-0">
                {essentialCategories.map((category) => {
                  const categoryCount = category.types.reduce((sum, typeId) => sum + (serviceCounts[typeId] || 0), 0);
                  const isActive = category.types.includes(activeTab);
                  
                  return (
                    <TabsTrigger
                      key={category.id}
                      value={category.types[0]}
                      onClick={() => setActiveTab(category.types[0])}
                      className={cn(
                        "py-3 px-2 data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md",
                        isActive && "border-primary"
                      )}
                      data-testid={`tab-${category.id}`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-sm font-medium">{category.name}</span>
                        <Badge 
                          variant={isActive ? "default" : "secondary"} 
                          className={cn(
                            "text-xs h-5",
                            isActive && `bg-gradient-to-r ${category.color} text-white border-0`
                          )}
                        >
                          {categoryCount}
                        </Badge>
                      </div>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </div>

            {/* Service Type Filters */}
            <Card>
              <CardContent className="p-3">
                <ScrollArea className="w-full">
                  <div className="flex gap-2">
                    {essentialCategories
                      .find(cat => cat.types.includes(activeTab))
                      ?.types.map((typeId) => {
                        const type = serviceTypes.find(t => t.id === typeId);
                        if (!type) return null;
                        const Icon = iconMap[type.icon] || MapPin;
                        const isActive = activeTab === type.id;
                        const count = serviceCounts[type.id] || 0;
                        
                        return (
                          <Button
                            key={type.id}
                            variant={isActive ? "default" : "outline"}
                            size="sm"
                            onClick={() => setActiveTab(type.id)}
                            className={cn(
                              "gap-2 shrink-0",
                              isActive && `bg-gradient-to-r ${tabColors[type.id]?.gradient || 'from-primary to-primary'} text-white`
                            )}
                          >
                            <Icon className="h-4 w-4" />
                            {type.label}
                            <Badge variant="secondary" className="ml-1 text-xs">
                              {count}
                            </Badge>
                          </Button>
                        );
                      })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Services Grid */}
            <div>
              {isLoading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i}>
                      <CardContent className="p-4 space-y-3">
                        <Skeleton className="h-12 w-12 rounded-lg" />
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-1/2" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredServices.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="p-12 text-center">
                    <div className="flex flex-col items-center gap-4">
                      {(() => {
                        const type = serviceTypes.find(t => t.id === activeTab);
                        const Icon = iconMap[type?.icon || 'MapPin'] || MapPin;
                        return <Icon className="h-16 w-16 text-muted-foreground/50" />;
                      })()}
                      <div>
                        <h3 className="font-semibold text-lg mb-2">No services found</h3>
                        <p className="text-sm text-muted-foreground">
                          {searchedPlace ? (
                            `No services within ${maxDistance[0]} km of ${searchedPlace.name}`
                          ) : (
                            `Try increasing the distance or search a different location`
                          )}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold">
                        {serviceTypes.find(t => t.id === activeTab)?.label || 'Services'}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Found {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'}
                        {searchedPlace && ` near ${searchedPlace.name}`}
                      </p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredServices.map((service) => {
                      const Icon = getServiceIcon(service.type);
                      return (
                        <Card 
                          key={service.id || `${service.name}-${service.lat}`}
                          className="hover:shadow-lg transition-all cursor-pointer group"
                          onClick={() => setSelectedService(service)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <div className={cn(
                                "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-md",
                                `bg-gradient-to-br ${tabColors[service.type]?.gradient || 'from-primary to-primary'}`
                              )}>
                                <Icon className="h-6 w-6 text-white" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-sm group-hover:text-primary transition-colors truncate">
                                  {service.name}
                                </h3>
                                
                                {/* Rating - Prominent Display */}
                                {service.rating && (
                                  <div className="flex items-center gap-2 my-2">
                                    <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/30 px-2 py-1 rounded-md border border-amber-200 dark:border-amber-900">
                                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                      <span className="font-bold text-sm text-amber-700 dark:text-amber-300">
                                        {service.rating.toFixed(1)}
                                      </span>
                                    </div>
                                    <div className="flex">
                                      {renderStars(service.rating)}
                                    </div>
                                  </div>
                                )}
                                
                                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                                  {service.address}
                                </p>
                                <p className="text-xs font-medium mt-1">
                                  {service.city}, {service.state}
                                </p>
                                
                                <div className="flex items-center gap-2 mt-3 flex-wrap">
                                  <Badge variant="outline" className="text-xs">
                                    <Navigation className="h-3 w-3 mr-1" />
                                    {formatDistance(service.distance)}
                                  </Badge>
                                  {service.isOpen && (
                                    <Badge className="text-xs bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-300 border-green-200">
                                      <Clock className="h-3 w-3 mr-1" />
                                      Open
                                    </Badge>
                                  )}
                                  {service.phone && (
                                    <Badge variant="outline" className="text-xs">
                                      <Phone className="h-3 w-3 mr-1" />
                                      Call
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
