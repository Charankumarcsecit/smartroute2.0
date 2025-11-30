import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Route,
  Compass,
  AlertTriangle,
  Shield,
  MapPin,
  MapPinned,
  Mic,
  Newspaper,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const mainMenuItems = [
  {
    title: "Info",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Route Planner",
    url: "/planner",
    icon: Route,
  },
  {
    title: "Trip Planner",
    url: "/trip-planner",
    icon: MapPinned,
    badge: "AI",
  },
  {
    title: "News",
    url: "/news",
    icon: Newspaper,
    badge: "LIVE",
  },
  {
    title: "Essentials",
    url: "/essentials",
    icon: Compass,
  },
  {
    title: "Emergency",
    url: "/emergency",
    icon: AlertTriangle,
    badge: "SOS",
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 via-orange-600 to-blue-600 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
            <Shield className="h-7 w-7 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">SmartRoute</span>
            <span className="text-xs text-muted-foreground font-medium">Smart Travel India</span>
          </div>
        </Link>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => {
                const isActive = location === item.url;
                return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive}
                    className={cn(
                      "transition-all duration-300 hover:scale-105",
                      isActive && "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg hover:from-orange-600 hover:to-orange-700"
                    )}
                  >
                    <Link href={item.url} data-testid={`nav-${item.title.toLowerCase().replace(' ', '-')}`}>
                      <item.icon className="h-4 w-4" />
                      <span className="font-medium">{item.title}</span>
                      {item.badge && (
                        <Badge 
                          variant={item.badge === "SOS" ? "destructive" : "secondary"} 
                          className={cn(
                            "ml-auto text-xs font-bold",
                            item.badge === "NEW" && "bg-gradient-to-r from-green-500 to-green-600 text-white border-0 animate-pulse",
                            item.badge === "LIVE" && "bg-gradient-to-r from-red-500 to-red-600 text-white border-0 animate-pulse",
                            item.badge === "SOS" && "animate-pulse"
                          )}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>Serving all of India</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          24x7 Highway Helpline: 1033
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
