'use client';

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Clock3,
  Copy,
  Disc3,
  ExternalLink,
  FileAudio2,
  Image as ImageIcon,
  MoreHorizontal,
  Music4,
  RadioTower,
  Trash2,
  Pencil,
} from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { useTRPC } from "@/trpc/client";
import { DeleteSongDialog } from "../components/delete-song-dialog";
import { formatDuration } from "../utils";

type SongDetailViewProps = {
  songId: string;
};

type MetadataItemProps = {
  label: string;
  value: string;
};

function MetadataItem({ label, value }: MetadataItemProps) {
  return (
    <div className="space-y-1 border border-white/6 bg-white/3 p-4 transition-colors hover:border-white/12 hover:bg-white/5">
      <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">{label}</p>
      <p className="break-all font-mono text-sm text-zinc-100">{value}</p>
    </div>
  );
}

export function SongDetailView({ songId }: SongDetailViewProps) {
  const router = useRouter();
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.songs.getById.queryOptions({ id: songId }));
  const { song } = data;

  const youtubeUrl = useMemo(() => {
    return song.youtubeId ? `https://www.youtube.com/watch?v=${song.youtubeId}` : null;
  }, [song.youtubeId]);

  const coverAlt = `${song.title} cover art`;

  const copyToClipboard = async (value: string) => {
    await navigator.clipboard.writeText(value);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <Button
            asChild
            variant="outline"
            className="h-10 border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            <Link href="/songs">
              <ArrowLeft className="h-4 w-4" />
              Back to Songs
            </Link>
          </Button>
          <p className="text-sm text-zinc-500">Inspector route for song metadata and source assets.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled
            className="h-10 flex-1 border-white/10 bg-white/5 text-zinc-300 sm:flex-none"
          >
            <Pencil className="h-4 w-4" />
            Edit Song
          </Button>
          <DeleteSongDialog
            songId={song.id}
            songTitle={song.title}
            onDeleted={() => {
              router.push("/songs");
              router.refresh();
            }}
            trigger={
              <Button
                type="button"
                variant="outline"
                className="h-10 flex-1 border-red-500/20 bg-red-500/10 text-red-300 hover:bg-red-500/15 sm:flex-none"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            }
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="More song actions"
                className="size-10 border-white/10 bg-white/5 text-white hover:bg-white/10"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="border-white/10 bg-zinc-950 text-white">
              <DropdownMenuItem onClick={() => copyToClipboard(song.id)}>
                <Copy className="h-4 w-4" />
                Copy song ID
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => copyToClipboard(song.r2Key)}>
                <Copy className="h-4 w-4" />
                Copy asset key
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DeleteSongDialog
                songId={song.id}
                songTitle={song.title}
                onDeleted={() => {
                  router.push("/songs");
                  router.refresh();
                }}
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
              {youtubeUrl ? (
                <>
                  <DropdownMenuItem asChild>
                    <a href={youtubeUrl} target="_blank" rel="noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      Open YouTube Source
                    </a>
                  </DropdownMenuItem>
                </>
              ) : null}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Card className="overflow-hidden border-white/5 `bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.22),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] shadow-2xl backdrop-blur-xl">
        <CardContent className="space-y-6 p-3 sm:p-5 lg:space-y-8 lg:p-8">
          <div className="grid gap-4 sm:gap-6 xl:grid-cols-[320px_1fr] xl:gap-8">
            <div className="relative overflow-hidden border border-white/8 bg-black/30">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.22),transparent_55%)]" />
              <div className="relative aspect-video">
                {song.coverImage ? (
                  <Image
                    src={song.coverImage}
                    alt={coverAlt}
                    fill
                    className="object-cover"
                    unoptimized
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-white/4">
                    <Disc3 className="h-24 w-24 text-zinc-700" />
                  </div>
                )}
              </div>
              <div className="relative flex items-center justify-between border-t border-white/8 bg-black/35 px-4 py-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">Duration</p>
                  <p className="mt-1 font-mono text-lg text-white">{formatDuration(song.duration)}</p>
                </div>
                <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-emerald-200">
                  Active Asset
                </div>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="border-blue-400/20 bg-blue-400/10 text-blue-100">
                    Music Inspector
                  </Badge>
                  {song.albumName ? (
                    <Badge variant="outline" className="border-white/10 bg-white/5 text-zinc-300">
                      Album Attached
                    </Badge>
                  ) : null}
                  {song.lastfmId ? (
                    <Badge variant="outline" className="border-white/10 bg-white/5 text-zinc-300">
                      Last.fm Linked
                    </Badge>
                  ) : null}
                </div>
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">{song.title}</h1>
                  <p className="max-w-2xl text-sm leading-6 text-zinc-400">
                    Detailed record for this track across imported metadata, normalized identifiers, and source asset references.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {song.artists.map((artist) => (
                    <Badge
                      key={artist.id}
                      variant="secondary"
                      className="border-white/5 bg-white/7 px-3 py-1 text-xs text-zinc-100 hover:bg-white/12"
                    >
                      {artist.name}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="border border-white/6 bg-white/3 p-4 transition-colors hover:border-white/12 hover:bg-white/5">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Clock3 className="h-4 w-4 text-blue-300" />
                    <span className="text-[11px] uppercase tracking-[0.2em]">Runtime</span>
                  </div>
                  <p className="mt-3 font-mono text-2xl text-white">{formatDuration(song.duration)}</p>
                </div>
                <div className="border border-white/6 bg-white/3 p-4 transition-colors hover:border-white/12 hover:bg-white/5">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Music4 className="h-4 w-4 text-blue-300" />
                    <span className="text-[11px] uppercase tracking-[0.2em]">Artists</span>
                  </div>
                  <p className="mt-3 font-mono text-2xl text-white">{song.artists.length}</p>
                </div>
                <div className="border border-white/6 bg-white/3 p-4 transition-colors hover:border-white/12 hover:bg-white/5">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <RadioTower className="h-4 w-4 text-blue-300" />
                    <span className="text-[11px] uppercase tracking-[0.2em]">Imported</span>
                  </div>
                  <p className="mt-3 text-sm text-white">{format(new Date(song.createdAt), "MMM d, yyyy")}</p>
                </div>
              </div>

              <div className="rounded-none border border-white/6 bg-black/25 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">Album</p>
                    <p className="mt-2 text-lg text-white">{song.albumName ?? "No album metadata"}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">Created At</p>
                    <p className="mt-2 text-sm text-zinc-300">{format(new Date(song.createdAt), "PPP p")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator className="bg-white/8" />

          <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
            <Card className="border-white/6 bg-black/25">
              <CardHeader className="border-b border-white/6">
                <CardTitle className="text-white">Metadata</CardTitle>
                <CardDescription>
                  Core identifiers and imported metadata verified from the current schema.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 pt-4 sm:pt-6 md:grid-cols-2">
                <MetadataItem label="Song ID" value={song.id} />
                <MetadataItem label="Normalized Track" value={song.normalizedTrackName} />
                <MetadataItem label="Last.fm ID" value={song.lastfmId ?? "Not available"} />
                <MetadataItem label="YouTube Title" value={song.youtubeTitle ?? "Not available"} />
              </CardContent>
            </Card>

            <Card className="border-white/6 bg-black/25">
              <CardHeader className="border-b border-white/6">
                <CardTitle className="text-white">Source Assets</CardTitle>
                <CardDescription>
                  Storage and external source references connected to this song.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-4 sm:pt-6">
                <div className="flex items-start gap-3 border border-white/6 bg-white/3 p-4">
                  <FileAudio2 className="mt-0.5 h-4 w-4 text-blue-300" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">R2 Asset Key</p>
                    <p className="mt-2 break-all font-mono text-sm text-white">{song.r2Key}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border border-white/6 bg-white/3 p-4">
                  <RadioTower className="mt-0.5 h-4 w-4 text-blue-300" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">YouTube Source</p>
                    <p className="mt-2 break-all font-mono text-sm text-white">{song.youtubeId}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border border-white/6 bg-white/3 p-4">
                  <ImageIcon className="mt-0.5 h-4 w-4 text-blue-300" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Cover Image</p>
                    <p className="mt-2 break-all font-mono text-sm text-white">
                      {song.coverImage ?? "No cover image available"}
                    </p>
                  </div>
                </div>
                {youtubeUrl ? (
                  <Button asChild variant="outline" className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10">
                    <a href={youtubeUrl} target="_blank" rel="noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      Open Source Video
                    </a>
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
