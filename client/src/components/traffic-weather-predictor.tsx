import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { format } from "date-fns";
import {
  AlertTriangle,
  Calendar as CalendarIcon,
  Cloud,
  CloudRain,
  CloudSnow,
  Sun,
  Wind,
  Zap,
  TrendingUp,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle,
  Activity,
  Route as RouteIcon,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Festival {
  id: string;
  name: string;
  nameHindi: string;
  trafficImpact: string;
  crowdedAreas: string[];
  description: string;
}

interface RegionalEvent {
  name: string;
  type: string;
  affectedAreas: string[];
  trafficImpact: string;
}

interface PredictiveData {
  trafficMultiplier: number;
  riskLevel: string;
  alerts: string[];
  festivals: Festival[];
  events: RegionalEvent[];
  recommendation: string;
}

interface WeatherAnalysis {
  weatherConditions: Array<{
    location: string;
    condition: string;
    lat: number;
    lng: number;
  }>;
  overallMultiplier: number;
  riskLevel: string;
  alerts: string[];
  recommendation: string;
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

interface TrafficWeatherPredictorProps {
  routeInfo?: RouteInfo;
}

export function TrafficWeatherPredictor({ routeInfo }: TrafficWeatherPredictorProps = {}) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [originLat, setOriginLat] = useState(28.6139);
  const [originLng, setOriginLng] = useState(77.2090);
  const [destLat, setDestLat] = useState(26.9124);
  const [destLng, setDestLng] = useState(75.7873);

  // Update coordinates when route info changes
  useEffect(() => {
    if (routeInfo) {
      setOriginLat(routeInfo.originLat);
      setOriginLng(routeInfo.originLng);
      setDestLat(routeInfo.destLat);
      setDestLng(routeInfo.destLng);
    }
  }, [routeInfo]);

  // Fetch predictive traffic data
  const { data: trafficData, isLoading: trafficLoading } = useQuery<PredictiveData>({
    queryKey: ['/api/traffic/predictive', originLat, originLng, selectedDate.toISOString()],
    queryFn: async () => {
      const response = await fetch(
        `/api/traffic/predictive?lat=${originLat}&lng=${originLng}&date=${selectedDate.toISOString()}`
      );
      return response.json();
    },
  });

  // Fetch weather route analysis
  const { data: weatherData, isLoading: weatherLoading } = useQuery<WeatherAnalysis>({
    queryKey: ['/api/weather/route-analysis', originLat, originLng, destLat, destLng],
    queryFn: async () => {
      const response = await fetch(
        `/api/weather/route-analysis?originLat=${originLat}&originLng=${originLng}&destLat=${destLat}&destLng=${destLng}`
      );
      return response.json();
    },
  });

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low": return "text-green-600 bg-green-100";
      case "medium": return "text-yellow-600 bg-yellow-100";
      case "high": return "text-orange-600 bg-orange-100";
      case "extreme": return "text-red-600 bg-red-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "low": return "border-green-500 bg-green-50";
      case "medium": return "border-yellow-500 bg-yellow-50";
      case "high": return "border-orange-500 bg-orange-50";
      case "extreme": return "border-red-500 bg-red-50";
      default: return "border-gray-500 bg-gray-50";
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case "clear": return <Sun className="h-5 w-5 text-yellow-500" />;
      case "moderate-rain": 
      case "heavy-rain": return <CloudRain className="h-5 w-5 text-blue-500" />;
      case "fog": return <Cloud className="h-5 w-5 text-gray-500" />;
      case "storm": return <Zap className="h-5 w-5 text-purple-500" />;
      case "heatwave": return <Sun className="h-5 w-5 text-red-500" />;
      default: return <Wind className="h-5 w-5" />;
    }
  };

  const trafficPercentage = trafficData ? Math.min((trafficData.trafficMultiplier - 1) * 50, 100) : 0;
  const weatherPercentage = weatherData ? Math.min((weatherData.overallMultiplier - 1) * 50, 100) : 0;

  return (
    <div className="space-y-4">
      {routeInfo && (
        <Alert>
          <RouteIcon className="h-4 w-4" />
          <AlertDescription>
            Analyzing traffic & weather for your route from <strong>{routeInfo.originName || 'Origin'}</strong> to <strong>{routeInfo.destName || 'Destination'}</strong>
            {routeInfo.routeDistance && ` (${routeInfo.routeDistance.toFixed(0)} km)`}
          </AlertDescription>
        </Alert>
      )}

      {/* Date Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Predictive Traffic & Weather Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {format(selectedDate, "PPP")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>

      {/* Festival & Events Traffic Prediction */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Festival & Events Impact
            </CardTitle>
            {trafficData && (
              <Badge className={getRiskColor(trafficData.riskLevel)}>
                {trafficData.riskLevel.toUpperCase()} RISK
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {trafficLoading ? (
            <div className="text-center text-muted-foreground py-8">
              Analyzing traffic patterns...
            </div>
          ) : trafficData ? (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Traffic Multiplier</span>
                  <span className="font-bold">{trafficData.trafficMultiplier.toFixed(1)}x</span>
                </div>
                <Progress value={trafficPercentage} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Expected travel time will be {trafficData.trafficMultiplier.toFixed(1)}x longer than normal
                </p>
              </div>

              <Alert variant={trafficData.riskLevel === 'extreme' || trafficData.riskLevel === 'high' ? 'destructive' : 'default'}>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Recommendation</AlertTitle>
                <AlertDescription>{trafficData.recommendation}</AlertDescription>
              </Alert>

              {trafficData.festivals.length > 0 && (
                <div className="space-y-2">
                  <div className="font-semibold text-sm">Upcoming Festivals</div>
                  <ScrollArea className="h-[200px]">
                    <div className="space-y-2">
                      {trafficData.festivals.map((festival) => (
                        <div
                          key={festival.id}
                          className={cn(
                            "p-3 rounded-lg border-l-4",
                            getImpactColor(festival.trafficImpact)
                          )}
                        >
                          <div className="flex items-start justify-between mb-1">
                            <div>
                              <div className="font-semibold">{festival.name}</div>
                              <div className="text-sm text-muted-foreground">{festival.nameHindi}</div>
                            </div>
                            <Badge variant="outline" className="capitalize">
                              {festival.trafficImpact}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{festival.description}</p>
                          <div className="text-xs">
                            <strong>Crowded Areas:</strong> {festival.crowdedAreas.join(", ")}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              )}

              {trafficData.events.length > 0 && (
                <div className="space-y-2">
                  <div className="font-semibold text-sm">Regional Events</div>
                  <div className="space-y-2">
                    {trafficData.events.map((event, idx) => (
                      <div key={idx} className="p-2 bg-muted rounded text-sm">
                        <div className="font-medium">{event.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {event.affectedAreas.join(", ")}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {trafficData.alerts.length > 0 && (
                <div className="space-y-2">
                  <div className="font-semibold text-sm">Traffic Alerts</div>
                  <div className="space-y-1">
                    {trafficData.alerts.map((alert, idx) => (
                      <Alert key={idx}>
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription className="text-xs">{alert}</AlertDescription>
                      </Alert>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </CardContent>
      </Card>

      {/* Climate-Adaptive Weather Analysis */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Cloud className="h-5 w-5" />
              Climate-Adaptive Route Analysis
            </CardTitle>
            {weatherData && (
              <Badge className={getRiskColor(weatherData.riskLevel)}>
                {weatherData.riskLevel.toUpperCase()} RISK
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {weatherLoading ? (
            <div className="text-center text-muted-foreground py-8">
              Analyzing weather conditions...
            </div>
          ) : weatherData ? (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Weather Impact</span>
                  <span className="font-bold">{weatherData.overallMultiplier.toFixed(1)}x</span>
                </div>
                <Progress value={weatherPercentage} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Weather conditions will increase travel time by {((weatherData.overallMultiplier - 1) * 100).toFixed(0)}%
                </p>
              </div>

              <Alert variant={weatherData.riskLevel === 'extreme' || weatherData.riskLevel === 'high' ? 'destructive' : 'default'}>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Weather Recommendation</AlertTitle>
                <AlertDescription>{weatherData.recommendation}</AlertDescription>
              </Alert>

              <div className="space-y-2">
                <div className="font-semibold text-sm">Route Weather Conditions</div>
                <div className="space-y-2">
                  {weatherData.weatherConditions.map((wc, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded">
                      {getWeatherIcon(wc.condition)}
                      <div className="flex-1">
                        <div className="font-medium text-sm">{wc.location}</div>
                        <div className="text-xs text-muted-foreground capitalize">
                          {wc.condition.replace('-', ' ')}
                        </div>
                      </div>
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </div>

              {weatherData.alerts.length > 0 && (
                <div className="space-y-2">
                  <div className="font-semibold text-sm">Weather Alerts</div>
                  <div className="space-y-1">
                    {weatherData.alerts.map((alert, idx) => (
                      <Alert key={idx}>
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription className="text-xs">{alert}</AlertDescription>
                      </Alert>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </CardContent>
      </Card>

      {/* Combined Risk Assessment */}
      {trafficData && weatherData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Combined Risk Assessment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-muted rounded">
                <div className="text-2xl font-bold">
                  {(trafficData.trafficMultiplier * weatherData.overallMultiplier).toFixed(1)}x
                </div>
                <div className="text-sm text-muted-foreground">Overall Delay Factor</div>
              </div>
              <div className="text-center p-4 bg-muted rounded">
                <div className={cn("text-2xl font-bold uppercase", getRiskColor(
                  trafficData.riskLevel === 'extreme' || weatherData.riskLevel === 'extreme' ? 'extreme' :
                  trafficData.riskLevel === 'high' || weatherData.riskLevel === 'high' ? 'high' :
                  trafficData.riskLevel === 'medium' || weatherData.riskLevel === 'medium' ? 'medium' : 'low'
                ))}>
                  {trafficData.riskLevel === 'extreme' || weatherData.riskLevel === 'extreme' ? 'EXTREME' :
                   trafficData.riskLevel === 'high' || weatherData.riskLevel === 'high' ? 'HIGH' :
                   trafficData.riskLevel === 'medium' || weatherData.riskLevel === 'medium' ? 'MEDIUM' : 'LOW'}
                </div>
                <div className="text-sm text-muted-foreground">Risk Level</div>
              </div>
            </div>

            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertTitle>Smart Travel Tip</AlertTitle>
              <AlertDescription>
                {trafficData.trafficMultiplier > 2.0 || weatherData.overallMultiplier > 2.0
                  ? "Consider postponing your trip or choosing an alternative date. Current conditions are not favorable for travel."
                  : trafficData.trafficMultiplier > 1.5 || weatherData.overallMultiplier > 1.5
                  ? "Plan to leave earlier than usual and keep extra time buffer for your journey."
                  : "Good conditions for travel! Monitor updates closer to your departure time."}
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
