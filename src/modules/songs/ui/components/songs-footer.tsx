import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

type SongsFooterProps = {
  hasNextPage?: boolean;
  songsCount: number;
  isFetchingNextPage: boolean;
  isRefreshing: boolean;
  onFetchNextPage: () => void;
};

export function SongsFooter({
  hasNextPage,
  songsCount,
  isFetchingNextPage,
  isRefreshing,
  onFetchNextPage,
}: SongsFooterProps) {
  return (
    <div className="flex flex-col items-center gap-4 border-t border-white/5 bg-white/1 pt-5">
      {hasNextPage ? (
        <Button
          variant="outline"
          size="sm"
          onClick={onFetchNextPage}
          disabled={isFetchingNextPage}
          className="h-10 min-w-40 rounded-none border-white/10 bg-white/5 text-white hover:bg-white/10"
        >
          {isFetchingNextPage ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Loading More...
            </>
          ) : (
            "Load More Songs"
          )}
        </Button>
      ) : songsCount > 0 ? (
        <p className="text-sm font-medium text-zinc-500">End of library - {songsCount} songs visible</p>
      ) : null}

      {isRefreshing && (
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <div className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
          Refreshing results...
        </div>
      )}
    </div>
  );
}

