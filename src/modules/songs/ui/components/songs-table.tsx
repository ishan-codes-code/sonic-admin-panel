'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Clock, ListMusic, Play } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";
import {
  Copy,
  ExternalLink,
  Eye,
  MoreHorizontal,
  Trash2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { DeleteSongDialog } from "./delete-song-dialog";
import { CoverPreviewDialog } from "./cover-preview-dialog";
import type { SongItem } from "../types";
import { formatDuration } from "../utils";

type SongsTableProps = {
  songs: SongItem[];
  isTableLoading: boolean;
  isRefreshing: boolean;
  hasActiveFilters: boolean;
};

type SongActionsProps = {
  song: SongItem;
  onNavigate: (songId: string) => void;
  onCopy: (value: string) => Promise<void>;
};

function SongArtwork({
  song,
  className,
}: {
  song: SongItem;
  className: string;
}) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  if (song.image) {
    return (
      <>
        <CoverPreviewDialog
          image={song.image}
          trackName={song.trackName}
          open={isPreviewOpen}
          onOpenChange={setIsPreviewOpen}
        />
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={cn(className, "cursor-pointer")}
              onClick={(e) => {
                e.stopPropagation();
                setIsPreviewOpen(true);
              }}
            >
              <Image
                src={song.image}
                alt={song.trackName}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                unoptimized
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <Play className="h-4 w-4 fill-white text-white" />
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent
            side="right"
            align="start"
            sideOffset={12}
            className="hidden border border-white/10 bg-zinc-950/98 p-2 shadow-2xl md:block"
          >
            <div className="w-[320px] overflow-hidden border border-white/8 bg-black">
              <div className="relative aspect-video">
                <Image
                  src={song.image}
                  alt={`${song.trackName} cover preview`}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </>
    );
  }

  return (
    <div className={className}>
      <div className="flex h-full w-full items-center justify-center">
        <ListMusic className="h-5 w-5 text-zinc-700" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
        <Play className="h-4 w-4 fill-white text-white" />
      </div>
    </div>
  );
}

function SongActions({ song, onNavigate, onCopy }: SongActionsProps) {
  const [isCoverOpen, setIsCoverOpen] = useState(false);

  return (
    <>
      {song.image && (
        <CoverPreviewDialog
          image={song.image}
          trackName={song.trackName}
          open={isCoverOpen}
          onOpenChange={setIsCoverOpen}
        />
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Open actions for ${song.trackName}`}
            className="text-zinc-400 hover:bg-white/10 hover:text-white"
            onClick={(event) => event.stopPropagation()}
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="min-w-40 border-white/10 bg-zinc-950 text-white"
          onClick={(event) => event.stopPropagation()}
        >
          <DropdownMenuItem onClick={() => onNavigate(song.id)}>
            <Eye className="h-4 w-4" />
            View Details
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onCopy(song.id)}>
            <Copy className="h-4 w-4" />
            Copy ID
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DeleteSongDialog
            songId={song.id}
            songTitle={song.trackName}
            trigger={
              <DropdownMenuItem
                variant="destructive"
                onSelect={(event) => event.preventDefault()}
              >
                <Trash2 className="h-4 w-4" />
                Delete Song
              </DropdownMenuItem>
            }
          />
          {song.image ? (
            <DropdownMenuItem onSelect={() => setIsCoverOpen(true)}>
              <ExternalLink className="h-4 w-4" />
              Open Cover
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

function TableLoadingRows() {
  return Array.from({ length: 6 }).map((_, index) => (
    <TableRow key={index} className="border-b border-white/5">
      <TableCell className="text-center">
        <div className="mx-auto h-4 w-8 animate-pulse bg-white/5" />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 animate-pulse bg-white/5" />
          <div className="space-y-2">
            <div className="h-4 w-40 animate-pulse bg-white/5" />
            <div className="h-3 w-24 animate-pulse bg-white/5" />
          </div>
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <div className="h-4 w-28 animate-pulse bg-white/5" />
      </TableCell>
      <TableCell>
        <div className="flex gap-2">
          <div className="h-5 w-16 animate-pulse bg-white/5" />
          <div className="h-5 w-12 animate-pulse bg-white/5" />
        </div>
      </TableCell>
      <TableCell>
        <div className="h-4 w-10 animate-pulse bg-white/5" />
      </TableCell>
      <TableCell className="hidden lg:table-cell">
        <div className="h-4 w-20 animate-pulse bg-white/5" />
      </TableCell>
      <TableCell className="text-right">
        <div className="ml-auto h-8 w-8 animate-pulse bg-white/5" />
      </TableCell>
    </TableRow>
  ));
}

function EmptyState({ hasActiveFilters }: { hasActiveFilters: boolean }) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={7} className="py-24 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-none border border-white/10 bg-white/5">
          {hasActiveFilters ? (
            <Check className="h-7 w-7 text-zinc-600" />
          ) : (
            <ListMusic className="h-8 w-8 text-zinc-600" />
          )}
        </div>
        <h3 className="text-lg font-medium text-zinc-200">
          {hasActiveFilters ? "No results match your filters" : "No songs found"}
        </h3>
        <p className="mx-auto mt-2 max-w-72 text-sm text-zinc-500">
          {hasActiveFilters
            ? "Try widening your search, clearing a filter, or adjusting the duration range."
            : "Start by adding tracks to your database and they will show up here."}
        </p>
      </TableCell>
    </TableRow>
  );
}

export function SongsTable({
  songs,
  isTableLoading,
  isRefreshing,
  hasActiveFilters,
}: SongsTableProps) {
  const router = useRouter();

  const navigateToSong = (songId: string) => {
    router.push(`/songs/${songId}`);
  };

  const copyValue = async (value: string) => {
    await navigator.clipboard.writeText(value);
  };

  return (
    <div className="space-y-3">
      <div className="space-y-3 md:hidden">
        {isTableLoading ? (
          Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="space-y-3 border border-white/6 bg-white/[0.03] p-3">
              <div className="flex items-start gap-3">
                <div className="h-18 w-18 shrink-0 animate-pulse bg-white/5" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="h-4 w-3/4 animate-pulse bg-white/5" />
                  <div className="h-3 w-1/2 animate-pulse bg-white/5" />
                  <div className="flex gap-2">
                    <div className="h-5 w-14 animate-pulse bg-white/5" />
                    <div className="h-5 w-12 animate-pulse bg-white/5" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-14 animate-pulse bg-white/5" />
                <div className="h-14 animate-pulse bg-white/5" />
              </div>
            </div>
          ))
        ) : songs.length > 0 ? (
          songs.map((song, index) => (
            <div
              key={song.id}
              tabIndex={0}
              role="button"
              onClick={() => navigateToSong(song.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  navigateToSong(song.id);
                }
              }}
              className={cn(
                "group space-y-3 border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.015))] p-3 transition-colors hover:border-white/12 hover:bg-white/[0.05] focus-visible:border-blue-400/40 focus-visible:outline-none",
                isRefreshing && "opacity-80"
              )}
            >
              <div className="flex items-start gap-3">
                <SongArtwork
                  song={song}
                  className="relative h-18 w-18 shrink-0 overflow-hidden border border-white/5 bg-white/10"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                        Track {(index + 1).toString().padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-base font-semibold leading-5 text-white">
                        {song.trackName}
                      </h3>
                    </div>
                    <div onClick={(event) => event.stopPropagation()}>
                      <SongActions song={song} onNavigate={navigateToSong} onCopy={copyValue} />
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1">
                    {song.artists.map((artist) => (
                      <Badge
                        key={`${song.id}-${artist}`}
                        variant="secondary"
                        className="h-5 border-white/5 bg-white/7 px-2 py-0 text-[10px] text-zinc-200"
                      >
                        {artist}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="border border-white/6 bg-black/20 p-2.5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">Album</p>
                  <p className="mt-1 truncate text-sm text-zinc-200">
                    {song.albumName || "Single"}
                  </p>
                </div>
                <div className="border border-white/6 bg-black/20 p-2.5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">Duration</p>
                  <p className="mt-1 font-mono text-sm text-zinc-200">{formatDuration(song.duration)}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/6 pt-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  ID: {song.id.slice(0, 8)}
                </p>
                <p className="text-xs text-zinc-500" suppressHydrationWarning>
                  {format(new Date(song.createdAt), "MMM d, yyyy")}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="border border-white/6 bg-white/[0.03]">
            <table className="w-full">
              <tbody>
                <EmptyState hasActiveFilters={hasActiveFilters} />
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="hidden md:block">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="border-b border-white/5 bg-white/2">
              <TableRow className="border-none hover:bg-transparent">
                <TableHead className="w-15 text-center text-zinc-500">#</TableHead>
                <TableHead className="font-medium text-zinc-400">Track Info</TableHead>
                <TableHead className="hidden font-medium text-zinc-400 md:table-cell">Album</TableHead>
                <TableHead className="font-medium text-zinc-400">Artist</TableHead>
                <TableHead className="w-20 font-medium text-zinc-400">
                  <Clock className="h-4 w-4" />
                </TableHead>
                <TableHead className="hidden font-medium text-zinc-400 lg:table-cell">Added</TableHead>
                <TableHead className="w-14 text-right text-zinc-500">View</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isTableLoading ? (
                <TableLoadingRows />
              ) : songs.length > 0 ? (
                songs.map((song, index) => (
                  <TableRow
                    key={song.id}
                    tabIndex={0}
                    role="button"
                    onClick={() => navigateToSong(song.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        navigateToSong(song.id);
                      }
                    }}
                    className={cn(
                      "group cursor-pointer border-b border-white/5 transition-colors hover:bg-white/2 focus-visible:bg-white/2 focus-visible:outline-none",
                      isRefreshing && "opacity-80"
                    )}
                  >
                    <TableCell className="text-center font-mono text-xs text-zinc-500">
                      {(index + 1).toString().padStart(2, "0")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <SongArtwork
                          song={song}
                          className="relative h-10 w-10 shrink-0 overflow-hidden rounded-none border border-white/5 bg-white/10"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-zinc-100">{song.trackName}</div>
                          <div className="truncate font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            ID: {song.id.slice(0, 8)}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-zinc-400 md:table-cell">
                      <span className="block max-w-37.5 truncate">
                        {song.albumName || <span className="italic text-zinc-600">Single</span>}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {song.artists.map((artist) => (
                          <Badge
                            key={`${song.id}-${artist}`}
                            variant="secondary"
                            className="h-5 border-white/5 bg-white/5 px-2 py-0 text-[10px] text-zinc-300 hover:bg-white/10"
                          >
                            {artist}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-zinc-400">
                      {formatDuration(song.duration)}
                    </TableCell>
                    <TableCell
                      className="hidden font-mono text-xs text-zinc-500 lg:table-cell"
                      suppressHydrationWarning
                    >
                      {format(new Date(song.createdAt), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="text-right">
                      <SongActions song={song} onNavigate={navigateToSong} onCopy={copyValue} />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <EmptyState hasActiveFilters={hasActiveFilters} />
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
