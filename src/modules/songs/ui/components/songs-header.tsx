import { ListMusic } from "lucide-react";

import { Badge } from "@/components/ui/badge";

type SongsHeaderProps = {
  songsCount: number;
  hasActiveFilters: boolean;
  isRefreshing: boolean;
};

export function SongsHeader({
  songsCount,
  hasActiveFilters,
  isRefreshing,
}: SongsHeaderProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-3xl font-bold tracking-tight text-white">
          <ListMusic className="h-8 w-8 text-indigo-500" />
          Songs Library
        </h1>
        <p className="text-zinc-400">
          Search, filter, and monitor uploaded tracks with fast server-backed queries.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="border-white/10 bg-white/5 px-3 py-1 text-zinc-300">
          {songsCount} Tracks Loaded
        </Badge>
        {hasActiveFilters && (
          <Badge variant="outline" className="border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-indigo-200">
            Filters Active
          </Badge>
        )}
        {isRefreshing && (
          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-200">
            Updating
          </Badge>
        )}
      </div>
    </div>
  );
}

