'use client';

import { Card, CardContent } from "@/components/ui/card";
import { useSongsViewModel } from "../hooks/use-songs-view-model";
import { SongsFiltersToolbar } from "../components/songs-filters-toolbar";
import { SongsFooter } from "../components/songs-footer";
import { SongsHeader } from "../components/songs-header";
import { SongsTable } from "../components/songs-table";

export function SongsView() {
  const vm = useSongsViewModel();

  return (
    <div className="space-y-4 sm:space-y-6">
      <SongsHeader
        songsCount={vm.songs.length}
        hasActiveFilters={vm.hasActiveFilters}
        isRefreshing={vm.isRefreshing}
      />

      <Card className="overflow-hidden border border-white/5 bg-white/2 shadow-2xl backdrop-blur-xl">
        <CardContent className="space-y-4 p-3 sm:space-y-5 sm:p-5">
          <SongsFiltersToolbar
            search={vm.search}
            onSearchChange={vm.setSearch}
            debouncedSearch={vm.debouncedSearch}
            filters={vm.filters}
            setFilters={vm.setFilters}
            artistOptions={vm.artistOptions}
            artistName={vm.artistName}
            dateRange={vm.dateRange}
            durationLabel={vm.durationLabel}
            hasActiveFilters={vm.hasActiveFilters}
            onClearFilters={vm.clearFilters}
          />

          <SongsTable
            songs={vm.songs}
            isTableLoading={vm.isTableLoading}
            isRefreshing={vm.isRefreshing}
            hasActiveFilters={vm.hasActiveFilters}
          />

          <SongsFooter
            hasNextPage={vm.hasNextPage}
            songsCount={vm.songs.length}
            isFetchingNextPage={vm.isFetchingNextPage}
            isRefreshing={vm.isRefreshing}
            onFetchNextPage={() => vm.fetchNextPage()}
          />
        </CardContent>
      </Card>
    </div>
  );
}
