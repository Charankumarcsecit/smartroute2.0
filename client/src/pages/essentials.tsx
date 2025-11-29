import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { IndiaMap } from "@/components/india-map";
import { useGeolocation } from "@/hooks/use-geolocation";
import {
  mockEssentialServices,
  serviceTypes,
  calculateDistance,
  formatDistance,
} from "@/lib/india-data";
import type { EssentialService } from "@shared/schema";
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
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, any> = {
  Fuel,
  Hospital,
  Landmark,
  Zap,
  UtensilsCrossed,
  Coffee,
};

export default function Essentials() {
  const { nearestCity, latitude, longitude } = useGeolocation();
  const [activeTab, setActiveTab] = useState("petrol");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxDistance, setMaxDistance] = useState([50]);
  const [selectedService, setSelectedService] = useState<any | null>(null);

  const userLat = latitude || nearestCity?.lat || 28.6139;
  const userLng = longitude || nearestCity?.lng || 77.2090;

  // Fetch services from API
  const { data: apiServices, isLoading, error } = useQuery<EssentialService[]>({
    queryKey: ['/api/services'],
  });

  // Use API data if available, otherwise fallback to mock data
  const allServices = useMemo(() => {
    if (apiServices && apiServices.length > 0) {
      return apiServices.map(s => ({
        ...s,
        isOpen: s.isOpen ?? true,
      }));
    }
    return mockEssentialServices.map(s => ({
      ...s,
      id: 0,
      isOpen: true,
    }));
  }, [apiServices]);

  const filteredServices = useMemo(() => {
    return allServices
      .filter((service) => {
        if (service.type !== activeTab) return false;
        
        const distance = calculateDistance(userLat, userLng, service.lat, service.lng);
        if (distance > maxDistance[0]) return false;
        
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          return (
            service.name.toLowerCase().includes(query) ||
            service.city?.toLowerCase().includes(query) ||
            service.address?.toLowerCase().includes(query)
          );
        }
        
        return true;
      })
      .map((service) => ({
        ...service,
        distance: calculateDistance(userLat, userLng, service.lat, service.lng),
      }))
      .sort((a, b) => a.distance - b.distance);
  }, [activeTab, searchQuery, maxDistance, userLat, userLng, allServices]);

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
    <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)]">
      <div className="lg:w-[450px] lg:shrink-0 lg:border-r flex flex-col">
        <div className="p-4 border-b space-y-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Essentials</h1>
            <p className="text-sm text-muted-foreground">
              Find nearby services along your route
            </p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-services"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Distance</span>
              <span className="text-sm text-muted-foreground">
                Within {maxDistance[0]} km
              </span>
            </div>
            <Slider
              value={maxDistance}
              onValueChange={setMaxDistance}
              max={100}
              min={5}
              step={5}
              data-testid="slider-distance"
            />
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="w-full justify-start rounded-none border-b h-auto p-0 bg-transparent overflow-x-auto">
            {serviceTypes.map((type) => {
              const Icon = iconMap[type.icon] || MapPin;
              return (
                <TabsTrigger
                  key={type.id}
                  value={type.id}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-4"
                  data-testid={`tab-${type.id}`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">{type.name}</span>
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {serviceCounts[type.id] || 0}
                  </Badge>
                </TabsTrigger>
              );
            })}
          </TabsList>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-3">
              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="overflow-visible">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <Skeleton className="h-10 w-10 rounded-lg" />
                          <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-3 w-1/2" />
                            <Skeleton className="h-3 w-1/4" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredServices.length === 0 ? (
                <div className="text-center py-8">
                  <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="font-medium">No services found</p>
                  <p className="text-sm text-muted-foreground">
                    Try adjusting your filters or search query
                  </p>
                </div>
              ) : (
                filteredServices.map((service, index) => {
                  const Icon = getServiceIcon(service.type);
                  return (
                    <Card
                      key={service.id || index}
                      className={cn(
                        "cursor-pointer transition-all hover-elevate overflow-visible",
                        selectedService === service && "ring-2 ring-primary"
                      )}
                      onClick={() => setSelectedService(service)}
                      data-testid={`service-card-${index}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-medium truncate">{service.name}</h3>
                              <Badge variant="outline" className="shrink-0">
                                {formatDistance(service.distance)}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground truncate">
                              {service.address}
                            </p>
                            <div className="flex items-center gap-3 mt-2">
                              {renderStars(service.rating)}
                              {service.isOpen && (
                                <Badge variant="secondary" className="text-xs text-green-600">
                                  <Clock className="h-3 w-3 mr-1" />
                                  Open
                                </Badge>
                              )}
                            </div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0" />
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          </ScrollArea>
        </Tabs>
      </div>

      <div className="flex-1 relative">
        <IndiaMap
          markers={mapMarkers}
          center={{ lat: userLat, lng: userLng }}
          zoom={10}
          className="h-full"
        />

        {selectedService && (
          <div className="absolute bottom-4 left-4 right-4 lg:right-auto lg:w-96">
            <Card className="overflow-visible shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    {(() => {
                      const Icon = getServiceIcon(selectedService.type);
                      return <Icon className="h-6 w-6 text-primary" />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold">{selectedService.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedService.address}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {renderStars(selectedService.rating)}
                      <span className="text-sm text-muted-foreground">
                        {selectedService.city}, {selectedService.state}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  {selectedService.phone && (
                    <a href={`tel:${selectedService.phone}`} className="flex-1">
                      <Button variant="outline" className="w-full">
                        <Phone className="h-4 w-4 mr-2" />
                        Call
                      </Button>
                    </a>
                  )}
                  <Button className="flex-1" data-testid="button-navigate">
                    <Navigation className="h-4 w-4 mr-2" />
                    Navigate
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
