import { format } from "date-fns";

import type { SongFilters } from "./types";

export function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function formatDateInput(date?: Date) {
  return date ? format(date, "yyyy-MM-dd") : undefined;
}

export function formatDateFilterLabel(filters: SongFilters) {
  if (filters.fromDate && filters.toDate) {
    return `${format(filters.fromDate, "MMM d")} - ${format(filters.toDate, "MMM d")}`;
  }

  if (filters.fromDate) {
    return `From ${format(filters.fromDate, "MMM d")}`;
  }

  if (filters.toDate) {
    return `Until ${format(filters.toDate, "MMM d")}`;
  }

  return "Any date";
}

export function buildDurationLabel(filters: SongFilters) {
  if (filters.minDuration && filters.maxDuration) {
    return `${filters.minDuration}s - ${filters.maxDuration}s`;
  }

  if (filters.minDuration) {
    return `Min ${filters.minDuration}s`;
  }

  if (filters.maxDuration) {
    return `Max ${filters.maxDuration}s`;
  }

  return null;
}

