import { useState, useMemo } from "react";
import { Check, ChevronsUpDown, MapPin, Locate } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { indianCities } from "@/lib/india-data";
import type { IndianCity } from "@shared/schema";

interface CitySelectorProps {
  value: IndianCity | null;
  onChange: (city: IndianCity) => void;
  placeholder?: string;
  label?: string;
  showLocationButton?: boolean;
  onUseCurrentLocation?: () => void;
  currentLocationCity?: IndianCity | null;
  className?: string;
  disabled?: boolean;
  testId?: string;
}

export function CitySelector({
  value,
  onChange,
  placeholder = "Select city...",
  label,
  showLocationButton = false,
  onUseCurrentLocation,
  currentLocationCity,
  className,
  disabled = false,
  testId = "city-selector",
}: CitySelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredCities = useMemo(() => {
    if (!search) return indianCities;
    const lowerSearch = search.toLowerCase();
    return indianCities.filter(
      (city) =>
        city.name.toLowerCase().includes(lowerSearch) ||
        city.state.toLowerCase().includes(lowerSearch)
    );
  }, [search]);

  const metroCities = useMemo(
    () => filteredCities.filter((c) => c.isMetro),
    [filteredCities]
  );
  const otherCities = useMemo(
    () => filteredCities.filter((c) => !c.isMetro),
    [filteredCities]
  );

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
                  <span className="text-xs text-muted-foreground">
                    ({value.state})
                  </span>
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
                placeholder="Search cities..."
                value={search}
                onValueChange={setSearch}
                data-testid={`${testId}-search`}
              />
              <CommandList className="max-h-[300px]">
                <CommandEmpty>No city found.</CommandEmpty>

                {metroCities.length > 0 && (
                  <CommandGroup heading="Metro Cities">
                    {metroCities.map((city) => (
                      <CommandItem
                        key={city.name}
                        value={city.name}
                        onSelect={() => {
                          onChange(city);
                          setOpen(false);
                          setSearch("");
                        }}
                        className="cursor-pointer"
                        data-testid={`${testId}-option-${city.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            value?.name === city.name
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        <MapPin className="mr-2 h-4 w-4 text-primary" />
                        <span className="font-medium">{city.name}</span>
                        <span className="ml-2 text-xs text-muted-foreground">
                          {city.state}
                        </span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}

                {otherCities.length > 0 && (
                  <CommandGroup heading="Other Cities">
                    {otherCities.slice(0, 20).map((city) => (
                      <CommandItem
                        key={city.name}
                        value={city.name}
                        onSelect={() => {
                          onChange(city);
                          setOpen(false);
                          setSearch("");
                        }}
                        className="cursor-pointer"
                        data-testid={`${testId}-option-${city.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            value?.name === city.name
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>{city.name}</span>
                        <span className="ml-2 text-xs text-muted-foreground">
                          {city.state}
                        </span>
                      </CommandItem>
                    ))}
                    {otherCities.length > 20 && (
                      <div className="p-2 text-center text-xs text-muted-foreground">
                        Type to search more cities...
                      </div>
                    )}
                  </CommandGroup>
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
        <p className="text-xs text-muted-foreground">
          Detected: {currentLocationCity.name}, {currentLocationCity.state}
        </p>
      )}
    </div>
  );
}
