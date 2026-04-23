import type { inferRouterOutputs } from "@trpc/server";

import type { AppRouter } from "@/trpc/routers/_app";

export const PAGE_SIZE = 20;

export type SongFilters = {
  artistId: string;
  fromDate?: Date;
  toDate?: Date;
  minDuration: string;
  maxDuration: string;
};

export const DEFAULT_FILTERS: SongFilters = {
  artistId: "all",
  fromDate: undefined,
  toDate: undefined,
  minDuration: "",
  maxDuration: "",
};

type RouterOutputs = inferRouterOutputs<AppRouter>;
type SongsGetAllOutput = RouterOutputs["songs"]["getAll"];
type SongsGetByIdOutput = RouterOutputs["songs"]["getById"];

export type SongItem = SongsGetAllOutput["songs"][number];
export type ArtistOption = RouterOutputs["songs"]["listArtists"][number];
export type SongDetail = SongsGetByIdOutput["song"];
