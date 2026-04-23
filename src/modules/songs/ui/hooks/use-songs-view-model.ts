'use client';

import { useEffect, useMemo, useState } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import type { DateRange } from "react-day-picker";

import { useTRPC } from "@/trpc/client";
import {
  DEFAULT_FILTERS,
  PAGE_SIZE,
  type SongFilters,
} from "../types";
import {
  buildDurationLabel,
  formatDateInput,
} from "../utils";

export function useSongsViewModel() {
  const trpc = useTRPC();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState<SongFilters>(DEFAULT_FILTERS);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [search]);

  const queryInput = useMemo(() => {
    const minDuration = filters.minDuration === "" ? undefined : Number(filters.minDuration);
    const maxDuration = filters.maxDuration === "" ? undefined : Number(filters.maxDuration);

    return {
      limit: PAGE_SIZE,
      offset: 0,
      search: debouncedSearch || undefined,
      artistId: filters.artistId !== "all" ? filters.artistId : undefined,
      fromDate: formatDateInput(filters.fromDate),
      toDate: formatDateInput(filters.toDate),
      minDuration: Number.isFinite(minDuration) ? minDuration : undefined,
      maxDuration: Number.isFinite(maxDuration) ? maxDuration : undefined,
    };
  }, [debouncedSearch, filters]);

  const { data: artistOptions = [] } = useQuery(trpc.songs.listArtists.queryOptions());
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isPending,
  } = useInfiniteQuery(
    trpc.songs.getAll.infiniteQueryOptions(queryInput, {
      getNextPageParam: (lastPage) => lastPage.nextOffset,
      initialCursor: 0,
    })
  );

  const songs = data?.pages.flatMap((page) => page.songs) ?? [];
  const artistName = artistOptions.find((artist) => artist.id === filters.artistId)?.name;
  const hasActiveFilters = Boolean(
    search.trim() ||
      filters.artistId !== "all" ||
      filters.fromDate ||
      filters.toDate ||
      filters.minDuration ||
      filters.maxDuration
  );
  const isTableLoading = isPending && songs.length === 0;
  const isRefreshing = isFetching && !isFetchingNextPage && !isTableLoading;
  const durationLabel = buildDurationLabel(filters);
  const dateRange: DateRange | undefined =
    filters.fromDate || filters.toDate
      ? {
          from: filters.fromDate,
          to: filters.toDate,
        }
      : undefined;

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setFilters(DEFAULT_FILTERS);
  };

  return {
    search,
    setSearch,
    debouncedSearch,
    filters,
    setFilters,
    songs,
    artistOptions,
    artistName,
    hasActiveFilters,
    isTableLoading,
    isRefreshing,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    durationLabel,
    dateRange,
    clearFilters,
  };
}

