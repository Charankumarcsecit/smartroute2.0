import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  MapPin,
  Navigation,
  Calendar as CalendarIcon,
  Users,
  Wallet,
  Hotel,
  MapPinned,
  UtensilsCrossed,
  Camera,
  Coffee,
  ShoppingBag,
  Sparkles,
  Loader2,
  Star,
  Clock,
  IndianRupee,
  Info,
  CheckCircle2,
  TrendingUp,
  Plane,
  Train,
  Car as CarIcon,
  AlertCircle,
} from "lucide-react";

interface TripPlan {
  overview: {
    destination: string;
    duration: string;
    totalCost: {
      budget: number;
      moderate: number;
      luxury: number;
    };
    bestTimeToVisit: string;
    weather: string;
  };
  itinerary: {
    day: number;
    title: string;
    activities: {
      time: string;
      activity: string;
      location: string;
      cost: number;
      duration: string;
      description: string;
    }[];
  }[];
  accommodations: {
    name: string;
    type: string;
    rating: number;
    pricePerNight: number;
    amenities: string[];
    location: string;
  }[];
  attractions: {
    name: string;
    category: string;
    rating: number;
    entryFee: number;
    timings: string;
    description: string;
    mustVisit: boolean;
  }[];
  restaurants: {
    name: string;
    cuisine: string;
    rating: number;
    avgCost: number;
    speciality: string;
    location: string;
  }[];
  transportation: {
    mode: string;
    from: string;
    to: string;
    cost: number;
    duration: string;
    details: string;
  }[];
  tips: string[];
  essentials: {
    category: string;
    items: string[];
  }[];
}

export default function TripPlanner() {
  const { toast } = useToast();
  const [startPoint, setStartPoint] = useState("");
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [travelers, setTravelers] = useState("2");
  const [budget, setBudget] = useState("moderate");
  const [isPlanning, setIsPlanning] = useState(false);
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);

  const handlePlanTrip = async () => {
    if (!startPoint || !destination) {
      toast({
        title: "Missing Information",
        description: "Please enter both starting point and destination.",
        variant: "destructive",
      });
      return;
    }

    if (!startDate || !endDate) {
      toast({
        title: "Missing Dates",
        description: "Please select start and end dates for your trip.",
        variant: "destructive",
      });
      return;
    }

    setIsPlanning(true);

    try {
      // Calculate days - minimum 1 day, add 1 to include both start and end date
      const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      const days = daysDiff === 0 ? 1 : daysDiff + 1;
      
      const response = await fetch("/api/trip/plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          startPoint,
          destination,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          days,
          travelers: parseInt(travelers),
          budget,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate trip plan");
      }

      const data = await response.json();
      setTripPlan(data.tripPlan);

      toast({
        title: "Trip Plan Ready! ✨",
        description: `Your ${days}-day trip to ${destination} has been planned.`,
      });
    } catch (error) {
      console.error("Error planning trip:", error);
      toast({
        title: "Planning Failed",
        description: "Unable to create trip plan. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPlanning(false);
    }
  };

  const getBudgetColor = (budgetType: string) => {
    switch (budgetType) {
      case "budget":
        return "from-green-500 to-green-600";
      case "moderate":
        return "from-blue-500 to-blue-600";
      case "luxury":
        return "from-purple-500 to-purple-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-pink-500 to-orange-600 flex items-center justify-center shadow-lg">
          <MapPinned className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">AI Trip Planner</h1>
          <p className="text-muted-foreground">
            Plan your perfect trip with AI-powered recommendations
          </p>
        </div>
      </div>

      {/* Trip Planning Form */}
      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-br from-pink-50 via-white to-orange-50 dark:from-pink-950/20 dark:via-background dark:to-orange-950/20">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-pink-600" />
            Plan Your Journey
          </CardTitle>
          <CardDescription>
            Enter your travel details and let AI create a personalized itinerary
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Starting Point */}
            <div className="space-y-2">
              <Label htmlFor="startPoint" className="flex items-center gap-2">
                <Navigation className="h-4 w-4 text-green-600" />
                Starting Point
              </Label>
              <Input
                id="startPoint"
                placeholder="e.g., Mumbai, Delhi, Bangalore"
                value={startPoint}
                onChange={(e) => setStartPoint(e.target.value)}
                className="border-2"
              />
            </div>

            {/* Destination */}
            <div className="space-y-2">
              <Label htmlFor="destination" className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-pink-600" />
                Destination
              </Label>
              <Input
                id="destination"
                placeholder="e.g., Goa, Jaipur, Kerala"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="border-2"
              />
            </div>

            {/* Start Date */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-blue-600" />
                Start Date
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal border-2",
                      !startDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* End Date */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-orange-600" />
                End Date
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal border-2",
                      !endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Number of Travelers */}
            <div className="space-y-2">
              <Label htmlFor="travelers" className="flex items-center gap-2">
                <Users className="h-4 w-4 text-purple-600" />
                Number of Travelers
              </Label>
              <Select value={travelers} onValueChange={setTravelers}>
                <SelectTrigger className="border-2">
                  <SelectValue placeholder="Select travelers" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Solo (1 person)</SelectItem>
                  <SelectItem value="2">Couple (2 people)</SelectItem>
                  <SelectItem value="3">Small Group (3 people)</SelectItem>
                  <SelectItem value="4">Family (4 people)</SelectItem>
                  <SelectItem value="5">Group (5+ people)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <Label htmlFor="budget" className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-green-600" />
                Budget Type
              </Label>
              <Select value={budget} onValueChange={setBudget}>
                <SelectTrigger className="border-2">
                  <SelectValue placeholder="Select budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget">Budget (Economical)</SelectItem>
                  <SelectItem value="moderate">Moderate (Comfortable)</SelectItem>
                  <SelectItem value="luxury">Luxury (Premium)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            onClick={handlePlanTrip}
            disabled={isPlanning}
            className="w-full bg-gradient-to-r from-pink-500 to-orange-600 hover:from-pink-600 hover:to-orange-700 text-white shadow-lg"
            size="lg"
          >
            {isPlanning ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Planning Your Trip...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Generate Trip Plan
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Trip Plan Display */}
      {tripPlan && (
        <div className="space-y-6">
          {/* Overview Card */}
          <Card className="border-2 shadow-lg overflow-hidden">
            <CardHeader className="bg-gradient-to-br from-pink-500 to-orange-600 text-white">
              <CardTitle className="text-2xl flex items-center gap-2">
                <MapPinned className="h-6 w-6" />
                {tripPlan.overview.destination}
              </CardTitle>
              <CardDescription className="text-pink-100">
                {tripPlan.overview.duration} • {tripPlan.overview.bestTimeToVisit}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Wallet className="h-4 w-4" />
                    Budget Estimates
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Budget:</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        ₹{tripPlan.overview.totalCost?.budget?.toLocaleString() || 'N/A'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Moderate:</span>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        ₹{tripPlan.overview.totalCost?.moderate?.toLocaleString() || 'N/A'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Luxury:</span>
                      <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                        ₹{tripPlan.overview.totalCost?.luxury?.toLocaleString() || 'N/A'}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    Weather
                  </div>
                  <p className="text-sm">{tripPlan.overview.weather}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    Best Time
                  </div>
                  <p className="text-sm">{tripPlan.overview.bestTimeToVisit}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Tabs */}
          <Tabs defaultValue="itinerary" className="space-y-4">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="itinerary">
                <Clock className="h-4 w-4 mr-2" />
                Itinerary
              </TabsTrigger>
              <TabsTrigger value="attractions">
                <Camera className="h-4 w-4 mr-2" />
                Attractions
              </TabsTrigger>
              <TabsTrigger value="hotels">
                <Hotel className="h-4 w-4 mr-2" />
                Hotels
              </TabsTrigger>
              <TabsTrigger value="food">
                <UtensilsCrossed className="h-4 w-4 mr-2" />
                Food
              </TabsTrigger>
              <TabsTrigger value="transport">
                <CarIcon className="h-4 w-4 mr-2" />
                Transport
              </TabsTrigger>
            </TabsList>

            {/* Itinerary Tab */}
            <TabsContent value="itinerary" className="space-y-4">
              {tripPlan.itinerary.map((day) => (
                <Card key={day.day}>
                  <CardHeader className="bg-gradient-to-r from-pink-50 to-orange-50 dark:from-pink-950/20 dark:to-orange-950/20">
                    <CardTitle className="text-lg">Day {day.day}: {day.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="space-y-4">
                      {day.activities.map((activity, idx) => (
                        <div key={idx} className="flex gap-4 p-4 rounded-lg border bg-muted/30">
                          <div className="flex-shrink-0">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm">
                              {activity.time}
                            </div>
                          </div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-start justify-between">
                              <h4 className="font-semibold">{activity.activity}</h4>
                              <Badge variant="secondary" className="ml-2">
                                <IndianRupee className="h-3 w-3 mr-1" />
                                {activity.cost}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {activity.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {activity.duration}
                              </span>
                            </div>
                            <p className="text-sm">{activity.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Attractions Tab */}
            <TabsContent value="attractions" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {tripPlan.attractions.map((attraction, idx) => (
                  <Card key={idx} className={attraction.mustVisit ? "border-2 border-pink-500" : ""}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Camera className="h-5 w-5 text-pink-600" />
                          {attraction.name}
                        </span>
                        {attraction.mustVisit && (
                          <Badge className="bg-gradient-to-r from-pink-500 to-orange-600 text-white">
                            Must Visit
                          </Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Badge variant="secondary">{attraction.category}</Badge>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{attraction.rating}</span>
                        </div>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm">{attraction.description}</p>
                      <Separator />
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {attraction.timings}
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-green-600">
                          <IndianRupee className="h-3 w-3" />
                          {attraction.entryFee}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Hotels Tab */}
            <TabsContent value="hotels" className="space-y-4">
              <div className="grid gap-4">
                {tripPlan.accommodations.map((hotel, idx) => (
                  <Card key={idx}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Hotel className="h-5 w-5 text-blue-600" />
                          {hotel.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{hotel.rating}</span>
                          </div>
                          <Badge variant="secondary">{hotel.type}</Badge>
                        </div>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <MapPin className="h-3 w-3" />
                        {hotel.location}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 rounded-lg">
                        <span className="text-sm font-medium">Price per Night</span>
                        <span className="text-lg font-bold text-blue-600 flex items-center">
                          <IndianRupee className="h-4 w-4" />
                          {hotel.pricePerNight.toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold mb-2">Amenities:</h4>
                        <div className="flex flex-wrap gap-2">
                          {hotel.amenities.map((amenity, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              <CheckCircle2 className="h-3 w-3 mr-1 text-green-600" />
                              {amenity}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Food Tab */}
            <TabsContent value="food" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {tripPlan.restaurants.map((restaurant, idx) => (
                  <Card key={idx}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <UtensilsCrossed className="h-5 w-5 text-orange-600" />
                          {restaurant.name}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{restaurant.rating}</span>
                        </div>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Badge variant="secondary">{restaurant.cuisine}</Badge>
                        <MapPin className="h-3 w-3" />
                        {restaurant.location}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Speciality:</span>
                        <span className="text-sm font-semibold">{restaurant.speciality}</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-950/20 dark:to-orange-900/20 rounded">
                        <span className="text-sm">Avg Cost for 2:</span>
                        <span className="font-bold text-orange-600 flex items-center">
                          <IndianRupee className="h-4 w-4" />
                          {restaurant.avgCost}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Transport Tab */}
            <TabsContent value="transport" className="space-y-4">
              {tripPlan.transportation.map((transport, idx) => (
                <Card key={idx}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white">
                        {transport.mode === "Flight" && <Plane className="h-6 w-6" />}
                        {transport.mode === "Train" && <Train className="h-6 w-6" />}
                        {(transport.mode === "Car" || transport.mode === "Taxi") && <CarIcon className="h-6 w-6" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-lg">{transport.mode}</h4>
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            <IndianRupee className="h-3 w-3 mr-1" />
                            {transport.cost.toLocaleString()}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <span className="flex items-center gap-1">
                            <Navigation className="h-3 w-3" />
                            {transport.from}
                          </span>
                          <span>→</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {transport.to}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {transport.duration}
                          </span>
                        </div>
                        <p className="text-sm">{transport.details}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>

          {/* Tips & Essentials */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-600" />
                  Travel Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {tripPlan.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-purple-600" />
                  Packing Essentials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tripPlan.essentials.map((category, idx) => (
                    <div key={idx}>
                      <h4 className="font-semibold text-sm mb-2">{category.category}:</h4>
                      <div className="flex flex-wrap gap-2">
                        {category.items.map((item, i) => (
                          <Badge key={i} variant="secondary">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
