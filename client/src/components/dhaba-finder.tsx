import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useGeolocation } from "@/hooks/use-geolocation";
import { 
  UtensilsCrossed,
  MapPin,
  Star,
  Phone,
  Clock,
  IndianRupee,
  Leaf,
  Truck,
  ParkingCircle,
  Heart,
  Navigation,
  Filter,
  Search,
  Route,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Dish {
  name: string;
  nameLocal: string;
  price: number;
  spiceLevel?: string;
  vegetarian: boolean;
}

interface Dhaba {
  id: number;
  name: string;
  nameLocal: string;
  type: string;
  cuisine: string[];
  lat: number;
  lng: number;
  address: string;
  city: string;
  state: string;
  highway?: string;
  phone: string;
  rating: number;
  priceRange: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  specialties: string[];
  hygieneScore: number;
  trustedByTruckers: boolean;
  parkingAvailable: boolean;
  vegetarian: boolean;
  description: string;
  popularDishes: Dish[];
  distance?: number;
}

interface RouteInfo {
  originLat: number;
  originLng: number;
  destLat: number;
  destLng: number;
  originName?: string;
  destName?: string;
  routeDistance?: number;
}

interface DhabaFinderProps {
  routeInfo?: RouteInfo;
}

export function DhabaFinder({ routeInfo }: DhabaFinderProps = {}) {
  const { latitude, longitude, nearestCity } = useGeolocation();
  const [selectedCuisine, setSelectedCuisine] = useState<string>("all");
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [truckerTrusted, setTruckerTrusted] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState<string>("all");
  const [maxDistance, setMaxDistance] = useState([100]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDhaba, setSelectedDhaba] = useState<Dhaba | null>(null);

  // Use route midpoint if available, otherwise use user location
  const userLat = routeInfo 
    ? (routeInfo.originLat + routeInfo.destLat) / 2 
    : latitude || nearestCity?.lat || 28.6139;
  const userLng = routeInfo 
    ? (routeInfo.originLng + routeInfo.destLng) / 2 
    : longitude || nearestCity?.lng || 77.2090;

  // Adjust search radius based on route distance
  useEffect(() => {
    if (routeInfo?.routeDistance) {
      const radius = Math.min(Math.max(routeInfo.routeDistance * 0.3, 50), 200);
      setMaxDistance([Math.round(radius)]);
    }
  }, [routeInfo]);

  // Fetch dhabas with filters
  const { data: dhabasData, isLoading } = useQuery<{
    count: number;
    dhabas: Dhaba[];
    cuisines: string[];
    dietaryOptions: string[];
  }>({
    queryKey: ['/api/dhabas', userLat, userLng, maxDistance[0], selectedCuisine, vegetarianOnly, priceRange, minRating, truckerTrusted],
    queryFn: async () => {
      const params = new URLSearchParams({
        lat: userLat.toString(),
        lng: userLng.toString(),
        maxDistance: maxDistance[0].toString(),
      });
      
      if (selectedCuisine !== 'all') params.append('cuisine', selectedCuisine);
      if (vegetarianOnly) params.append('vegetarian', 'true');
      if (truckerTrusted) params.append('trustedOnly', 'true');
      if (priceRange !== 'all') params.append('priceRange', priceRange);
      if (minRating > 0) params.append('minRating', minRating.toString());
      
      const response = await fetch(`/api/dhabas?${params.toString()}`);
      return response.json();
    },
  });

  const filteredDhabas = useMemo(() => {
    if (!dhabasData?.dhabas) return [];
    
    return dhabasData.dhabas.filter(dhaba => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          dhaba.name.toLowerCase().includes(query) ||
          dhaba.city.toLowerCase().includes(query) ||
          dhaba.specialties.some(s => s.toLowerCase().includes(query))
        );
      }
      return true;
    });
  }, [dhabasData, searchQuery]);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "h-3 w-3",
              star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            )}
          />
        ))}
        <span className="ml-1 text-sm font-medium">{rating.toFixed(1)}</span>
      </div>
    );
  };

  const getSpiceLevelColor = (level?: string) => {
    switch (level) {
      case "mild": return "bg-green-100 text-green-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "hot": return "bg-orange-100 text-orange-800";
      case "very-hot": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-4">
      {routeInfo && (
        <Alert>
          <Route className="h-4 w-4" />
          <AlertDescription>
            Showing dhabas along your route from <strong>{routeInfo.originName || 'Origin'}</strong> to <strong>{routeInfo.destName || 'Destination'}</strong>
            {routeInfo.routeDistance && ` (${routeInfo.routeDistance.toFixed(0)} km)`}
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UtensilsCrossed className="h-5 w-5" />
            Dhaba & Restaurant Finder
            <Badge variant="secondary" className="ml-auto">
              {dhabasData?.count || 0} places {routeInfo ? 'on route' : 'nearby'}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, city, or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Cuisine Type</label>
              <Select value={selectedCuisine} onValueChange={setSelectedCuisine}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cuisines</SelectItem>
                  {dhabasData?.cuisines.map((cuisine) => (
                    <SelectItem key={cuisine} value={cuisine}>
                      {cuisine}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Price Range</label>
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="₹">₹ Budget</SelectItem>
                  <SelectItem value="₹₹">₹₹ Moderate</SelectItem>
                  <SelectItem value="₹₹₹">₹₹₹ Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Min Rating</label>
              <Select value={minRating.toString()} onValueChange={(v) => setMinRating(parseFloat(v))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">All Ratings</SelectItem>
                  <SelectItem value="3">3+ Stars</SelectItem>
                  <SelectItem value="4">4+ Stars</SelectItem>
                  <SelectItem value="4.5">4.5+ Stars</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">
                Max Distance: {maxDistance[0]} km
              </label>
            </div>
            <Slider
              value={maxDistance}
              onValueChange={setMaxDistance}
              max={200}
              min={10}
              step={10}
              className="w-full"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="vegetarian"
                checked={vegetarianOnly}
                onCheckedChange={(checked) => setVegetarianOnly(checked as boolean)}
              />
              <label htmlFor="vegetarian" className="text-sm font-medium cursor-pointer flex items-center gap-1">
                <Leaf className="h-4 w-4 text-green-600" />
                Vegetarian Only
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="trucker"
                checked={truckerTrusted}
                onCheckedChange={(checked) => setTruckerTrusted(checked as boolean)}
              />
              <label htmlFor="trucker" className="text-sm font-medium cursor-pointer flex items-center gap-1">
                <Truck className="h-4 w-4 text-blue-600" />
                Trucker Trusted
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {isLoading ? (
          <Card className="col-span-2">
            <CardContent className="p-8 text-center text-muted-foreground">
              Loading dhabas...
            </CardContent>
          </Card>
        ) : filteredDhabas.length === 0 ? (
          <Card className="col-span-2">
            <CardContent className="p-8 text-center text-muted-foreground">
              No dhabas found. Try adjusting your filters.
            </CardContent>
          </Card>
        ) : (
          filteredDhabas.map((dhaba) => (
            <Card 
              key={dhaba.id} 
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedDhaba(dhaba)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{dhaba.name}</CardTitle>
                    <div className="text-sm text-muted-foreground">{dhaba.nameLocal}</div>
                  </div>
                  <Badge variant={dhaba.isOpen ? "default" : "secondary"}>
                    {dhaba.isOpen ? "Open" : "Closed"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {renderStars(dhaba.rating)}
                
                <div className="flex flex-wrap gap-2">
                  {dhaba.cuisine.map((c, idx) => (
                    <Badge key={idx} variant="outline">{c}</Badge>
                  ))}
                  <Badge variant="secondary">{dhaba.priceRange}</Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {dhaba.distance ? `${dhaba.distance.toFixed(1)} km away` : dhaba.city}
                    {dhaba.highway && <Badge variant="outline" className="text-xs">{dhaba.highway}</Badge>}
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {dhaba.openTime === "24/7" ? "Open 24/7" : `${dhaba.openTime} - ${dhaba.closeTime}`}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {dhaba.vegetarian && (
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      <Leaf className="h-3 w-3 mr-1" />
                      Pure Veg
                    </Badge>
                  )}
                  {dhaba.trustedByTruckers && (
                    <Badge variant="outline" className="text-blue-600 border-blue-600">
                      <Truck className="h-3 w-3 mr-1" />
                      Trucker Trusted
                    </Badge>
                  )}
                  {dhaba.parkingAvailable && (
                    <Badge variant="outline">
                      <ParkingCircle className="h-3 w-3 mr-1" />
                      Parking
                    </Badge>
                  )}
                </div>

                <div className="text-sm text-muted-foreground">
                  <strong>Specialties:</strong> {dhaba.specialties.join(", ")}
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Phone className="h-4 w-4 mr-1" />
                    Call
                  </Button>
                  <Button size="sm" variant="default" className="flex-1">
                    <Navigation className="h-4 w-4 mr-1" />
                    Navigate
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Selected Dhaba Details Modal */}
      {selectedDhaba && (
        <Card className="fixed inset-4 md:inset-auto md:right-4 md:top-4 md:w-96 z-50 shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
          <CardHeader className="border-b">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>{selectedDhaba.name}</CardTitle>
                <div className="text-sm text-muted-foreground mt-1">
                  {selectedDhaba.nameLocal}
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSelectedDhaba(null)}
              >
                ✕
              </Button>
            </div>
          </CardHeader>
          <ScrollArea className="flex-1">
            <CardContent className="p-6 space-y-4">
              <div>{renderStars(selectedDhaba.rating)}</div>
              
              <p className="text-sm">{selectedDhaba.description}</p>

              <div className="space-y-2">
                <div className="text-sm font-semibold">Popular Dishes</div>
                <div className="space-y-2">
                  {selectedDhaba.popularDishes.map((dish, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded">
                      <div className="space-y-1">
                        <div className="font-medium text-sm">{dish.name}</div>
                        <div className="text-xs text-muted-foreground">{dish.nameLocal}</div>
                        {dish.spiceLevel && (
                          <Badge className={cn("text-xs", getSpiceLevelColor(dish.spiceLevel))}>
                            🌶️ {dish.spiceLevel}
                          </Badge>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-semibold flex items-center">
                          <IndianRupee className="h-3 w-3" />
                          {dish.price}
                        </div>
                        {dish.vegetarian && <Leaf className="h-4 w-4 text-green-600 ml-auto" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div><strong>Address:</strong> {selectedDhaba.address}</div>
                <div><strong>Phone:</strong> {selectedDhaba.phone}</div>
                <div><strong>Hygiene Score:</strong> {selectedDhaba.hygieneScore}/10</div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Button>
                <Button variant="secondary" className="flex-1">
                  <Navigation className="mr-2 h-4 w-4" />
                  Navigate
                </Button>
              </div>
            </CardContent>
          </ScrollArea>
        </Card>
      )}
    </div>
  );
}
