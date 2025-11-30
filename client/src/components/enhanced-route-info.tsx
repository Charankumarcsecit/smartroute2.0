import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Fuel,
  Clock,
  DollarSign,
  Navigation,
  AlertTriangle,
  CheckCircle2,
  Hotel,
  Coffee,
  Wrench,
  Hospital,
  Flame
} from "lucide-react";
import type { RouteOption } from "@shared/schema";

interface EnhancedRouteInfoProps {
  route: RouteOption;
  className?: string;
}

export function EnhancedRouteInfo({ route, className }: EnhancedRouteInfoProps) {
  const formatDistance = (km: number) => `${km.toFixed(1)} km`;
  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const minutes = mins % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };
  const formatINR = (amount: number | null | undefined) => {
    if (amount === null || amount === undefined || isNaN(amount)) {
      return '₹0';
    }
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  };

  const totalCost = (route.fuelCost || 0) + (route.tollCost || 0);
  const costPerKm = route.distance > 0 ? totalCost / route.distance : 0;

  const trafficColor = {
    low: 'bg-green-500',
    moderate: 'bg-yellow-500',
    high: 'bg-orange-500',
    severe: 'bg-red-500'
  }[route.trafficLevel] || 'bg-gray-500';

  const safetyColor = route.safetyScore >= 8 ? 'text-green-600' : 
                      route.safetyScore >= 6 ? 'text-yellow-600' : 'text-red-600';

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-primary" />
            {route.name}
          </span>
          <Badge variant={route.safetyScore >= 8 ? "default" : "secondary"}>
            Safety {route.safetyScore}/10
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="warnings">Alerts</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 mt-4">
            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs">Distance</span>
                </div>
                <p className="text-xl font-bold">{formatDistance(route.distance)}</p>
              </div>
              
              <div className="p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Clock className="h-4 w-4" />
                  <span className="text-xs">Duration</span>
                </div>
                <p className="text-xl font-bold">{formatDuration(route.duration)}</p>
              </div>

              <div className="p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Fuel className="h-4 w-4" />
                  <span className="text-xs">Fuel Cost</span>
                </div>
                <p className="text-xl font-bold">{formatINR(route.fuelCost)}</p>
              </div>

              <div className="p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <DollarSign className="h-4 w-4" />
                  <span className="text-xs">Toll Cost</span>
                </div>
                <p className="text-xl font-bold">{formatINR(route.tollCost)}</p>
              </div>
            </div>

            {/* Total Cost */}
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-center justify-between">
                <span className="font-medium">Total Trip Cost</span>
                <span className="text-2xl font-bold text-primary">
                  {formatINR(totalCost)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {formatINR(Math.round(costPerKm))} per km
              </p>
            </div>

            {/* Traffic & Weather */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Traffic Level</span>
                <Badge variant="outline" className="capitalize">
                  <div className={`h-2 w-2 rounded-full ${trafficColor} mr-2`} />
                  {route.trafficLevel}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Weather</span>
                <span className="text-sm text-muted-foreground">{route.weatherCondition}</span>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="details" className="space-y-4 mt-4">
            {/* Highlights */}
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                Route Highlights
              </h4>
              <ul className="space-y-1">
                {route.highlights.map((highlight, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-green-600">•</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            {/* Waypoints */}
            {route.waypoints && route.waypoints.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Major Waypoints
                </h4>
                <div className="space-y-2">
                  {route.waypoints.slice(0, 5).map((waypoint, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary/50" />
                      <span className="text-muted-foreground">{waypoint.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Nearby Services */}
            <div>
              <h4 className="text-sm font-medium mb-2">Nearby Services</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Fuel className="h-4 w-4" />
                  <span>Petrol Pumps</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Coffee className="h-4 w-4" />
                  <span>Restaurants</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Hotel className="h-4 w-4" />
                  <span>Hotels</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Hospital className="h-4 w-4" />
                  <span>Hospitals</span>
                </div>
              </div>
            </div>

            {/* Safety Score Breakdown */}
            <div>
              <h4 className="text-sm font-medium mb-2">Safety Assessment</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Overall Safety</span>
                  <span className={`font-medium ${safetyColor}`}>
                    {route.safetyScore}/10
                  </span>
                </div>
                <Progress value={route.safetyScore * 10} className="h-2" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="warnings" className="space-y-3 mt-4">
            {route.warnings && route.warnings.length > 0 ? (
              route.warnings.map((warning, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-900 dark:text-amber-100">{warning}</p>
                </div>
              ))
            ) : (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <p className="text-sm text-green-900 dark:text-green-100">
                  No warnings for this route. Safe travels!
                </p>
              </div>
            )}

            {/* Traffic Info */}
            {route.trafficLevel === 'high' || route.trafficLevel === 'severe' ? (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800">
                <Flame className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-orange-900 dark:text-orange-100">
                    Heavy Traffic Expected
                  </p>
                  <p className="text-orange-800 dark:text-orange-200 text-xs mt-1">
                    Consider alternative routes or travel during off-peak hours
                  </p>
                </div>
              </div>
            ) : null}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
