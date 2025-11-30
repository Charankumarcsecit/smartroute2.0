import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Clock, 
  Fuel, 
  IndianRupee, 
  Shield, 
  Navigation, 
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { formatDuration, formatDistance, formatINR, getTrafficColor } from "@/lib/india-data";
import type { RouteOption } from "@shared/schema";
import { cn } from "@/lib/utils";

interface RouteCardProps {
  route: RouteOption;
  isSelected?: boolean;
  isBest?: boolean;
  onSelect?: () => void;
  onNavigate?: (route: RouteOption) => void;
  compact?: boolean;
}

export function RouteCard({ 
  route, 
  isSelected = false, 
  isBest = false,
  onSelect,
  onNavigate,
  compact = false,
}: RouteCardProps) {
  const safetyColor = route.safetyScore >= 8 
    ? "text-green-500" 
    : route.safetyScore >= 6 
    ? "text-yellow-500" 
    : "text-red-500";

  if (compact) {
    return (
      <Card 
        className={cn(
          "cursor-pointer transition-all hover-elevate",
          isSelected && "ring-2 ring-primary",
          isBest && "border-l-4 border-l-green-500"
        )}
        onClick={onSelect}
        data-testid={`route-card-${route.id}`}
      >
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-medium truncate">{route.name}</h4>
                {isBest && (
                  <Badge variant="default" className="shrink-0 text-xs">
                    Best
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                <span>{formatDistance(route.distance)}</span>
                <span>{formatDuration(route.duration)}</span>
                <span>{formatINR(route.fuelCost + (route.tollCost || 0))}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {onNavigate && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(route);
                  }}
                  className="shrink-0"
                  title="Navigate with this route"
                >
                  <Navigation className="h-4 w-4" />
                </Button>
              )}
              <div className={cn("text-lg font-bold", safetyColor)}>
                {route.safetyScore}/10
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className={cn(
        "overflow-visible transition-all",
        isSelected && "ring-2 ring-primary",
        isBest && "border-l-4 border-l-green-500"
      )}
      data-testid={`route-card-${route.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <CardTitle className="text-lg">{route.name}</CardTitle>
              {isBest && (
                <Badge variant="default">Recommended</Badge>
              )}
              <Badge 
                variant="outline" 
                className={getTrafficColor(route.trafficLevel)}
              >
                {route.trafficLevel.charAt(0).toUpperCase() + route.trafficLevel.slice(1)} Traffic
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {route.weatherCondition}
            </p>
          </div>
          <div className={cn(
            "flex flex-col items-center justify-center p-2 rounded-lg",
            safetyColor,
            "bg-current/10"
          )}>
            <Shield className="h-5 w-5" />
            <span className="text-sm font-bold mt-1">{route.safetyScore}/10</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <Navigation className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Distance</p>
              <p className="font-medium">{formatDistance(route.distance)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Duration</p>
              <p className="font-medium">{formatDuration(route.duration)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Fuel Cost</p>
              <p className="font-medium">{formatINR(route.fuelCost)}</p>
            </div>
          </div>
          {route.tollCost !== null && route.tollCost !== undefined && route.tollCost > 0 && (
            <div className="flex items-center gap-2">
              <IndianRupee className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Toll Cost</p>
                <p className="font-medium">{formatINR(route.tollCost)}</p>
              </div>
            </div>
          )}
        </div>

        {route.highlights.length > 0 && (
          <div>
            <p className="text-xs text-muted-foreground mb-2">Highlights</p>
            <div className="flex flex-wrap gap-2">
              {route.highlights.map((highlight, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {route.warnings.length > 0 && (
          <div>
            <p className="text-xs text-muted-foreground mb-2">Warnings</p>
            <div className="flex flex-wrap gap-2">
              {route.warnings.map((warning, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400"
                >
                  <AlertTriangle className="h-3 w-3" />
                  <span>{warning}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-lg font-bold">
              Total: {formatINR(route.fuelCost + (route.tollCost || 0))}
            </p>
            {(route.tollCost === null || route.tollCost === 0) && (
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                ✓ No toll charges on this route
              </p>
            )}
          </div>
          <div className="flex gap-2">
            {onNavigate && (
              <Button 
                variant="outline" 
                onClick={() => onNavigate(route)}
                className="gap-2"
                data-testid={`button-navigate-route-${route.id}`}
              >
                <Navigation className="h-4 w-4" />
                Navigate
              </Button>
            )}
            <Button onClick={onSelect} data-testid={`button-select-route-${route.id}`}>
              Select Route
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
