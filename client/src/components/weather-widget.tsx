import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Cloud, 
  Sun, 
  CloudRain, 
  Wind, 
  Droplets, 
  Thermometer,
  AlertTriangle,
} from "lucide-react";
import type { WeatherData } from "@shared/schema";
import { cn } from "@/lib/utils";

interface WeatherWidgetProps {
  weather: WeatherData;
  cityName: string;
  className?: string;
  compact?: boolean;
}

function getWeatherIcon(condition: string) {
  const lowerCondition = condition.toLowerCase();
  if (lowerCondition.includes("rain") || lowerCondition.includes("monsoon")) {
    return CloudRain;
  }
  if (lowerCondition.includes("cloud")) {
    return Cloud;
  }
  return Sun;
}

export function WeatherWidget({ 
  weather, 
  cityName, 
  className,
  compact = false,
}: WeatherWidgetProps) {
  const WeatherIcon = getWeatherIcon(weather.condition);

  if (compact) {
    return (
      <div className={cn("flex items-center gap-3 p-3 rounded-lg bg-card", className)}>
        <WeatherIcon className="h-8 w-8 text-primary" />
        <div>
          <p className="font-medium">{weather.temperature}°C</p>
          <p className="text-xs text-muted-foreground">{cityName}</p>
        </div>
      </div>
    );
  }

  return (
    <Card className={cn("overflow-visible", className)}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Weather - {cityName}</CardTitle>
          {weather.isMonsoon && (
            <Badge variant="secondary" className="text-xs">
              <CloudRain className="h-3 w-3 mr-1" />
              Monsoon
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <WeatherIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <p className="text-3xl font-bold">{weather.temperature}°C</p>
            <p className="text-sm text-muted-foreground">{weather.condition}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-blue-500" />
            <div>
              <p className="text-xs text-muted-foreground">Humidity</p>
              <p className="font-medium">{weather.humidity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-xs text-muted-foreground">Wind</p>
              <p className="font-medium">{weather.windSpeed} km/h</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Thermometer className="h-4 w-4 text-orange-500" />
            <div>
              <p className="text-xs text-muted-foreground">Feels Like</p>
              <p className="font-medium">{weather.temperature + 2}°C</p>
            </div>
          </div>
        </div>

        {weather.alerts.length > 0 && (
          <div className="space-y-2">
            {weather.alerts.map((alert, i) => (
              <div
                key={i}
                className="flex items-center gap-2 p-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400"
              >
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <p className="text-xs">{alert}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
