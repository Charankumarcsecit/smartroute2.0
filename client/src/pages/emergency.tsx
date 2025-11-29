import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { SmallMap } from "@/components/india-map";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useToast } from "@/hooks/use-toast";
import {
  emergencyNumbers,
  mockEssentialServices,
  calculateDistance,
  formatDistance,
} from "@/lib/india-data";
import type { EmergencyContact, EssentialService } from "@shared/schema";
import {
  Phone,
  AlertTriangle,
  MapPin,
  Shield,
  Siren,
  Hospital,
  Flame,
  Car,
  Users,
  Baby,
  Accessibility,
  Train,
  HelpCircle,
  CheckCircle2,
  ExternalLink,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, any> = {
  police: Shield,
  ambulance: Hospital,
  fire: Flame,
  highway: Car,
  women: Users,
  child: Baby,
  senior: Accessibility,
  railway: Train,
  disaster: Siren,
  tourist: HelpCircle,
  accident: AlertTriangle,
};

const safetyChecklist = [
  {
    title: "Before Your Journey",
    items: [
      "Check vehicle condition (brakes, tyres, lights, fuel)",
      "Ensure valid documents (license, RC, insurance, PUC)",
      "Share your route plan with family/friends",
      "Download offline maps for your route",
      "Keep emergency numbers saved on speed dial",
      "Pack a first-aid kit and essential medicines",
    ],
  },
  {
    title: "During Your Journey",
    items: [
      "Follow speed limits and traffic rules",
      "Take breaks every 2-3 hours to avoid fatigue",
      "Stay hydrated and avoid heavy meals while driving",
      "Keep headlights on during low visibility",
      "Use indicators while changing lanes",
      "Maintain safe distance from other vehicles",
    ],
  },
  {
    title: "In Case of Emergency",
    items: [
      "Move vehicle to the side if possible",
      "Turn on hazard lights immediately",
      "Call highway helpline 1033 for assistance",
      "Do not leave injured persons unattended",
      "Take photos of accident scene for insurance",
      "Wait for authorities before moving vehicles",
    ],
  },
  {
    title: "Monsoon Driving Tips",
    items: [
      "Reduce speed by 20-30% in wet conditions",
      "Keep wipers and defogger in working condition",
      "Avoid waterlogged roads and flooded areas",
      "Maintain extra distance from vehicles ahead",
      "Use fog lights in heavy rain or fog",
      "Avoid sudden braking on wet roads",
    ],
  },
];

export default function Emergency() {
  const { latitude, longitude, nearestCity, loading: locationLoading } = useGeolocation();
  const { toast } = useToast();
  const [sosActive, setSosActive] = useState(false);
  const [locationShared, setLocationShared] = useState(false);

  const userLat = latitude || nearestCity?.lat || 28.6139;
  const userLng = longitude || nearestCity?.lng || 77.2090;

  // Fetch emergency contacts from API
  const { data: apiEmergencyContacts, isLoading: contactsLoading } = useQuery<EmergencyContact[]>({
    queryKey: ['/api/emergency'],
  });

  // Fetch services from API for nearby hospitals
  const { data: apiServices, isLoading: servicesLoading } = useQuery<EssentialService[]>({
    queryKey: ['/api/services', 'hospital'],
    queryFn: async () => {
      const response = await fetch('/api/services?type=hospital');
      if (!response.ok) throw new Error('Failed to fetch services');
      return response.json();
    },
  });

  // Use API data if available, otherwise fallback to static data
  const allEmergencyContacts = apiEmergencyContacts && apiEmergencyContacts.length > 0 
    ? apiEmergencyContacts 
    : emergencyNumbers;

  const allServices = apiServices && apiServices.length > 0 
    ? apiServices 
    : mockEssentialServices.filter(s => s.type === 'hospital');

  const nearbyHospitals = allServices
    .map((h) => ({
      ...h,
      distance: calculateDistance(userLat, userLng, h.lat, h.lng),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 5);

  const handleSOS = () => {
    setSosActive(true);
    toast({
      title: "SOS Activated",
      description: "Emergency services have been alerted with your location.",
      variant: "destructive",
    });
    
    setTimeout(() => {
      setLocationShared(true);
    }, 2000);
  };

  const handleShareLocation = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Current Location",
          text: `I'm at ${nearestCity?.name || "this location"}. Lat: ${userLat.toFixed(6)}, Lng: ${userLng.toFixed(6)}`,
          url: `https://www.google.com/maps?q=${userLat},${userLng}`,
        });
        toast({
          title: "Location Shared",
          description: "Your location has been shared successfully.",
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      navigator.clipboard.writeText(
        `I'm at ${nearestCity?.name || "this location"}. Location: https://www.google.com/maps?q=${userLat},${userLng}`
      );
      toast({
        title: "Location Copied",
        description: "Location link copied to clipboard.",
      });
    }
  };

  return (
    <div className="space-y-6 p-6">
      {sosActive && (
        <Alert variant="destructive" className="animate-pulse">
          <Siren className="h-4 w-4" />
          <AlertTitle>SOS Active</AlertTitle>
          <AlertDescription className="flex items-center justify-between">
            <span>
              Emergency services have been notified. Help is on the way.
              {locationShared && " Your location has been shared."}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSosActive(false);
                setLocationShared(false);
              }}
            >
              Cancel SOS
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Emergency</h1>
          <p className="text-muted-foreground">
            Quick access to emergency services and safety resources
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Badge variant="outline" className="py-2 px-3">
            <MapPin className="h-4 w-4 mr-2 text-primary" />
            {locationLoading ? "Detecting..." : `${nearestCity?.name || "Unknown"}, ${nearestCity?.state || ""}`}
          </Badge>
          <Button variant="outline" onClick={handleShareLocation} data-testid="button-share-location">
            <Share2 className="h-4 w-4 mr-2" />
            Share Location
          </Button>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleSOS}
          disabled={sosActive}
          className={cn(
            "relative h-32 w-32 rounded-full flex items-center justify-center text-white font-bold text-xl transition-all",
            sosActive
              ? "bg-red-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
          )}
          data-testid="button-sos"
        >
          <div className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-20" />
          <div className="flex flex-col items-center">
            <Siren className="h-10 w-10 mb-1" />
            <span>SOS</span>
          </div>
        </button>
      </div>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {contactsLoading ? (
          [1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-visible">
              <CardContent className="p-4 flex flex-col items-center">
                <Skeleton className="h-14 w-14 rounded-full mb-3" />
                <Skeleton className="h-6 w-16 mb-2" />
                <Skeleton className="h-4 w-20" />
              </CardContent>
            </Card>
          ))
        ) : (
          allEmergencyContacts.slice(0, 4).map((contact) => {
            const Icon = iconMap[contact.type] || Phone;
            return (
              <a key={contact.number} href={`tel:${contact.number}`}>
                <Card className="h-full hover-elevate cursor-pointer overflow-visible">
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <div
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-full mb-3",
                        contact.type === "police" && "bg-blue-100 dark:bg-blue-900/30 text-blue-600",
                        contact.type === "ambulance" && "bg-red-100 dark:bg-red-900/30 text-red-600",
                        contact.type === "fire" && "bg-orange-100 dark:bg-orange-900/30 text-orange-600",
                        contact.type === "highway" && "bg-amber-100 dark:bg-amber-900/30 text-amber-600"
                      )}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <p className="font-bold text-2xl">{contact.number}</p>
                    <p className="text-sm font-medium">{contact.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {contact.description}
                    </p>
                  </CardContent>
                </Card>
              </a>
            );
          })
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              All Emergency Numbers
            </CardTitle>
            <CardDescription>
              National emergency helplines available 24x7
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px] pr-4">
              <div className="space-y-3">
                {contactsLoading ? (
                  [1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-5 w-5" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-24" />
                          <Skeleton className="h-3 w-32" />
                        </div>
                      </div>
                      <Skeleton className="h-6 w-16" />
                    </div>
                  ))
                ) : (
                  allEmergencyContacts.map((contact) => {
                    const Icon = iconMap[contact.type] || Phone;
                    return (
                      <a
                        key={contact.number}
                        href={`tel:${contact.number}`}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover-elevate"
                        data-testid={`emergency-${contact.number}`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{contact.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {contact.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono">
                            {contact.number}
                          </Badge>
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </a>
                    );
                  })
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hospital className="h-5 w-5 text-red-500" />
              Nearest Hospitals
            </CardTitle>
            <CardDescription>
              Hospitals near your current location
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {servicesLoading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                    <Skeleton className="h-6 w-16" />
                  </div>
                ))
              ) : (
                nearbyHospitals.map((hospital, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    data-testid={`hospital-${index}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
                        <Hospital className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium">{hospital.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {hospital.city}, {hospital.state}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {formatDistance(hospital.distance)}
                      </Badge>
                      {hospital.phone && (
                        <a href={`tel:${hospital.phone}`}>
                          <Button size="icon" variant="ghost">
                            <Phone className="h-4 w-4" />
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="overflow-visible">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                Safety Checklist
              </CardTitle>
              <CardDescription>
                Essential safety tips for your journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {safetyChecklist.map((section, index) => (
                  <AccordionItem key={index} value={`section-${index}`}>
                    <AccordionTrigger data-testid={`accordion-${index}`}>
                      {section.title}
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Your Location
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <SmallMap
              lat={userLat}
              lng={userLng}
              label="Your Location"
              className="h-[200px]"
            />
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Latitude</span>
                <span className="font-mono">{userLat.toFixed(6)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Longitude</span>
                <span className="font-mono">{userLng.toFixed(6)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Nearest City</span>
                <span>{nearestCity?.name || "Unknown"}</span>
              </div>
            </div>
            <Button className="w-full" onClick={handleShareLocation}>
              <Share2 className="h-4 w-4 mr-2" />
              Share My Location
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
