import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { 
  Navigation, 
  ArrowRight, 
  ArrowLeft, 
  ArrowUp,
  ArrowBigRight,
  CornerRightUp,
  Milestone
} from "lucide-react";

interface DirectionsStep {
  distance: number;
  duration: number;
  instructions: string;
  start_location: { lat: number; lng: number };
  end_location: { lat: number; lng: number };
  maneuver?: string;
}

interface TurnByTurnDirectionsProps {
  steps?: DirectionsStep[];
  className?: string;
}

export function TurnByTurnDirections({ steps = [], className }: TurnByTurnDirectionsProps) {
  const getManeuverIcon = (maneuver?: string) => {
    if (!maneuver) return <Navigation className="h-4 w-4" />;
    
    switch (maneuver) {
      case 'turn-right':
      case 'ramp-right':
        return <ArrowBigRight className="h-4 w-4" />;
      case 'turn-left':
      case 'ramp-left':
        return <ArrowLeft className="h-4 w-4" />;
      case 'straight':
        return <ArrowUp className="h-4 w-4" />;
      case 'merge':
        return <CornerRightUp className="h-4 w-4" />;
      default:
        return <ArrowRight className="h-4 w-4" />;
    }
  };

  const formatDistance = (meters: number) => {
    if (meters < 1000) {
      return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(1)} km`;
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.round(seconds / 60);
    if (mins < 60) {
      return `${mins} min`;
    }
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return `${hours}h ${remainingMins}m`;
  };

  const stripHtml = (html: string) => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  if (!steps || steps.length === 0) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Navigation className="h-5 w-5" />
            Turn-by-Turn Directions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Plan a route to see turn-by-turn directions
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Navigation className="h-5 w-5" />
            Turn-by-Turn Directions
          </CardTitle>
          <Badge variant="secondary">{steps.length} steps</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-3 pb-3 border-b last:border-0">
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {getManeuverIcon(step.maneuver)}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border min-h-[20px]" />
                  )}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-tight">
                      {stripHtml(step.instructions)}
                    </p>
                    <Badge variant="outline" className="shrink-0 text-xs">
                      {index + 1}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Milestone className="h-3 w-3" />
                      {formatDistance(step.distance)}
                    </span>
                    <span>•</span>
                    <span>{formatDuration(step.duration)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
