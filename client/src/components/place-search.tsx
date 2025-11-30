import { useState, useMemo, useCallback } from "react";
import { Check, ChevronsUpDown, MapPin, Locate, Loader2, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { IndianCity } from "@shared/schema";

interface PlaceSearchProps {
  value: IndianCity | null;
  onChange: (place: IndianCity) => void;
  placeholder?: string;
  label?: string;
  showLocationButton?: boolean;
  onUseCurrentLocation?: () => void;
  currentLocationCity?: IndianCity | null;
  className?: string;
  disabled?: boolean;
  testId?: string;
}

export function PlaceSearch({
  value,
  onChange,
  placeholder = "Search for a place...",
  label,
  showLocationButton = false,
  onUseCurrentLocation,
  currentLocationCity,
  className,
  disabled = false,
  testId = "place-search",
}: PlaceSearchProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);

  // Fetch places based on search query
  const { data: searchResults = [], isLoading: isSearching } = useQuery({
    queryKey: ["places", search],
    queryFn: async () => {
      if (!search || search.length < 1) return [];
      try {
        const response = await apiRequest("GET", `/api/places/search?q=${encodeURIComponent(search)}`);
        const data = await response.json();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        console.error("Place search error:", error);
        return [];
      }
    },
    enabled: search.length >= 1 && !showCustomInput,
  });

  const handleCustomLocation = useCallback(async () => {
    if (!search.trim()) return;
    
    try {
      // Try to geocode the custom location
      const response = await apiRequest("GET", `/api/places/geocode?q=${encodeURIComponent(search)}`);
      const geocoded = await response.json();
      
      onChange(geocoded);
      setOpen(false);
      setSearch("");
      setShowCustomInput(false);
    } catch (error) {
      console.error("Geocoding error:", error);
      
      // Fallback: Create a custom location with default coordinates
      const customPlace: IndianCity = {
        name: search.trim(),
        state: "Custom Location",
        lat: 20.5937, // Center of India as default
        lng: 78.9629,
        isMetro: false,
      };
      
      onChange(customPlace);
      setOpen(false);
      setSearch("");
      setShowCustomInput(false);
    }
  }, [search, onChange]);

  const handleSelect = useCallback((place: IndianCity) => {
    onChange(place);
    setOpen(false);
    setSearch("");
  }, [onChange]);

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label className="text-sm font-medium text-muted-foreground">
          {label}
        </label>
      )}
      <div className="flex gap-2">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full justify-between"
              disabled={disabled}
              data-testid={testId}
            >
              {value ? (
                <div className="flex items-center gap-2 truncate">
                  <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="truncate">{value.name}</span>
                  {value.state !== "Custom Location" && (
                    <span className="text-xs text-muted-foreground">
                      ({value.state})
                    </span>
                  )}
                  {value.state === "Custom Location" && (
                    <span className="text-xs text-blue-600">
                      (Custom)
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[350px] p-0" align="start">
            <Command shouldFilter={false}>
              <CommandInput
                placeholder={placeholder}
                value={search}
                onValueChange={setSearch}
                data-testid={`${testId}-search`}
              />
              <CommandList className="max-h-[300px]">
                {isSearching ? (
                  <div className="flex items-center justify-center p-4">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                ) : search.length < 1 ? (
                  <CommandEmpty>
                    Start typing to search for places...
                  </CommandEmpty>
                ) : searchResults.length === 0 ? (
                  <div className="p-4 space-y-2">
                    <div className="text-sm text-muted-foreground text-center">
                      No cities found for "{search}"
                    </div>
                    <CommandSeparator />
                    <CommandItem
                      onSelect={handleCustomLocation}
                      className="cursor-pointer justify-center"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      <span>Use "{search}" as custom location</span>
                    </CommandItem>
                  </div>
                ) : (
                  <>
                    <CommandGroup heading="Cities">
                      {searchResults.map((place) => (
                        <CommandItem
                          key={`${place.name}-${place.state}`}
                          value={place.name}
                          onSelect={() => handleSelect(place)}
                          className="cursor-pointer"
                          data-testid={`${testId}-option-${place.name.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              value?.name === place.name &&
                              value?.state === place.state
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                          <MapPin className="mr-2 h-4 w-4 text-primary" />
                          <div className="flex flex-col">
                            <span className="font-medium">{place.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {place.state}
                            </span>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                    <CommandSeparator />
                    <CommandGroup>
                      <CommandItem
                        onSelect={handleCustomLocation}
                        className="cursor-pointer"
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        <span className="text-xs">Use "{search}" as custom location</span>
                      </CommandItem>
                    </CommandGroup>
                  </>
                )}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {showLocationButton && onUseCurrentLocation && (
          <Button
            variant="outline"
            size="icon"
            onClick={onUseCurrentLocation}
            title="Use current location"
            disabled={disabled}
            data-testid={`${testId}-location-button`}
          >
            <Locate className="h-4 w-4" />
          </Button>
        )}
      </div>
      {currentLocationCity && showLocationButton && (
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
            Detected: {currentLocationCity.name}, {currentLocationCity.state}
          </p>
          <p className="text-xs text-amber-600">
            💡 Not your location? Type and select your city manually above
          </p>
        </div>
      )}
    </div>
  );
}
