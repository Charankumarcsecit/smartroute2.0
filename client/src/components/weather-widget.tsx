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
  CloudDrizzle,
  MapPin,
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
  if (lowerCondition.includes("shower") || lowerCondition.includes("drizzle")) {
    return CloudDrizzle;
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
    <Card className={cn("relative overflow-hidden border-0 shadow-xl", className)}>
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-500/90 via-slate-600/90 to-slate-700/90 dark:from-slate-600/90 dark:via-slate-700/90 dark:to-slate-800/90" />
      
      {/* Backdrop blur effect */}
      <div className="absolute inset-0 backdrop-blur-md bg-white/10 dark:bg-black/10" />
      
      {/* Content */}
      <CardContent className="relative p-6">
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          {/* Weather Icon */}
          <div className="flex items-center justify-center">
            <WeatherIcon className="h-12 w-12 text-white drop-shadow-lg" strokeWidth={1.5} />
          </div>
          
          {/* Temperature */}
          <div className="text-5xl font-light text-white tracking-tight">
            {weather.temperature}°
          </div>
          
          {/* Location */}
          <div className="flex items-center gap-1.5 text-white/90">
            <MapPin className="h-3.5 w-3.5" />
            <span className="text-sm font-medium">{cityName}</span>
          </div>
          
          {/* Condition */}
          <div className="text-base text-white/80 font-light">
            {weather.condition}
          </div>
        </div>
      </CardContent>

      {/* Alerts at the bottom if present */}
      {weather.alerts.length > 0 && (
        <div className="relative px-3 pb-3">
          <div className="space-y-1.5">
            {weather.alerts.map((alert, i) => (
              <div
                key={i}
                className="flex items-center gap-2 p-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm text-amber-100 border border-amber-400/30"
              >
                <AlertTriangle className="h-3 w-3 shrink-0" />
                <p className="text-xs">{alert}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
