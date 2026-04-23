import { CalendarDays, Search, SlidersHorizontal, X } from "lucide-react";
import type { DateRange } from "react-day-picker";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ArtistOption, SongFilters } from "../types";
import { formatDateFilterLabel } from "../utils";

type SongsFiltersToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  debouncedSearch: string;
  filters: SongFilters;
  setFilters: React.Dispatch<React.SetStateAction<SongFilters>>;
  artistOptions: ArtistOption[];
  artistName?: string;
  dateRange?: DateRange;
  durationLabel: string | null;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
};

export function SongsFiltersToolbar({
  search,
  onSearchChange,
  debouncedSearch,
  filters,
  setFilters,
  artistOptions,
  artistName,
  dateRange,
  durationLabel,
  hasActiveFilters,
  onClearFilters,
}: SongsFiltersToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-none border border-white/6 bg-black/20 p-2.5 sm:p-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search songs..."
            className="h-10 border-white/10 bg-white/5 pl-9 text-sm text-white placeholder:text-zinc-500 hover:border-white/15 focus-visible:border-indigo-400/60 focus-visible:ring-indigo-400/20"
          />
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3 xl:w-auto">
          <Select
            value={filters.artistId}
            onValueChange={(value) =>
              setFilters((current) => ({
                ...current,
                artistId: value,
              }))
            }
          >
            <SelectTrigger className="h-10 w-full border-white/10 bg-white/5 px-3 text-sm text-white hover:bg-white/8 sm:min-w-48">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-zinc-500" />
                <SelectValue placeholder="All artists" />
              </div>
            </SelectTrigger>
            <SelectContent className="border-white/10 bg-zinc-950 text-white">
              <SelectItem value="all">All artists</SelectItem>
              {artistOptions.map((artist) => (
                <SelectItem key={artist.id} value={artist.id}>
                  {artist.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="h-10 justify-start border-white/10 bg-white/5 px-3 text-left text-sm text-zinc-200 hover:bg-white/8 sm:min-w-48"
              >
                <CalendarDays className="h-4 w-4 text-zinc-500" />
                {formatDateFilterLabel(filters)}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-auto border-white/10 bg-zinc-950 p-0 text-white">
              <div className="border-b border-white/8 px-4 py-3">
                <p className="text-sm font-medium text-white">Created date</p>
                <p className="text-xs text-zinc-500">Choose a range to narrow recent uploads.</p>
              </div>
              <Calendar
                mode="range"
                selected={dateRange}
                onSelect={(range) =>
                  setFilters((current) => ({
                    ...current,
                    fromDate: range?.from,
                    toDate: range?.to,
                  }))
                }
                numberOfMonths={1}
              />
              <div className="flex items-center justify-between border-t border-white/8 px-4 py-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-zinc-400 hover:text-white"
                  onClick={() =>
                    setFilters((current) => ({
                      ...current,
                      fromDate: undefined,
                      toDate: undefined,
                    }))
                  }
                >
                  Clear dates
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          <div className="grid grid-cols-2 gap-2 sm:min-w-56">
            <Input
              type="number"
              min="0"
              value={filters.minDuration}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  minDuration: event.target.value,
                }))
              }
              placeholder="Min sec"
              className="h-10 border-white/10 bg-white/5 text-sm text-white placeholder:text-zinc-500 hover:border-white/15 focus-visible:border-indigo-400/60 focus-visible:ring-indigo-400/20"
            />
            <Input
              type="number"
              min="0"
              value={filters.maxDuration}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  maxDuration: event.target.value,
                }))
              }
              placeholder="Max sec"
              className="h-10 border-white/10 bg-white/5 text-sm text-white placeholder:text-zinc-500 hover:border-white/15 focus-visible:border-indigo-400/60 focus-visible:ring-indigo-400/20"
            />
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="h-10 justify-center border border-white/10 bg-white/5 px-3 text-zinc-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
            Clear Filters
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {debouncedSearch && (
          <Badge variant="outline" className="border-white/10 bg-white/5 text-zinc-300">
            Search: {debouncedSearch}
          </Badge>
        )}
        {artistName && (
          <Badge variant="outline" className="border-white/10 bg-white/5 text-zinc-300">
            Artist: {artistName}
          </Badge>
        )}
        {(filters.fromDate || filters.toDate) && (
          <Badge variant="outline" className="border-white/10 bg-white/5 text-zinc-300">
            Date: {formatDateFilterLabel(filters)}
          </Badge>
        )}
        {durationLabel && (
          <Badge variant="outline" className="border-white/10 bg-white/5 text-zinc-300">
            Duration: {durationLabel}
          </Badge>
        )}
        {!hasActiveFilters && (
          <span className="text-xs text-zinc-500">No filters applied.</span>
        )}
      </div>
    </div>
  );
}
