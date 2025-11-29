import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard } from "@/components/stats-card";
import { IndiaMap } from "@/components/india-map";
import { WeatherWidget } from "@/components/weather-widget";
import { useGeolocation } from "@/hooks/use-geolocation";
import { 
  indianCities, 
  nationalHighways, 
  getWeatherForCity,
  formatINR,
  formatDistance,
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
} from "lucide-react";

export default function Dashboard() {
  const { nearestCity, loading: locationLoading } = useGeolocation();
  const [weather, setWeather] = useState(getWeatherForCity("New Delhi"));

  useEffect(() => {
    if (nearestCity) {
      setWeather(getWeatherForCity(nearestCity.name));
    }
  }, [nearestCity]);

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
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to SmartRouteShield - Your intelligent travel companion for India
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {locationLoading ? (
            <Skeleton className="h-9 w-40" />
          ) : (
            <Badge variant="outline" className="py-2 px-3">
              <MapPin className="h-4 w-4 mr-2 text-primary" />
              {nearestCity?.name || "New Delhi"}, {nearestCity?.state || "Delhi"}
            </Badge>
          )}
          <Link href="/planner">
            <Button data-testid="button-plan-route">
              <Navigation className="h-4 w-4 mr-2" />
              Plan a Route
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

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

      <Card className="overflow-visible bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20">
                <TrendingUp className="h-7 w-7 text-primary" />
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
