import { z } from "zod";
import { baseProcedure, createTRPCRouter, protectedProcedure, adminProcedure } from "@/trpc/init";
import { db } from "@/db";
import { songs, songArtists, artists } from "@/db/schema";
import { and, asc, desc, eq, gte, ilike, inArray, lte } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { deleteR2Object } from "@/lib/r2";

const getAllSongsInputSchema = z.object({
  limit: z.number().min(1).max(100).default(20),
  offset: z.number().min(0).default(0),
  cursor: z.number().min(0).nullish(),
  search: z.string().trim().optional(),
  artistId: z.string().uuid().optional(),
  fromDate: z.string().optional(),
  toDate: z.string().optional(),
  minDuration: z.number().min(0).optional(),
  maxDuration: z.number().min(0).optional(),
});

const parseStartOfDay = (value?: string) => {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  date.setUTCHours(0, 0, 0, 0);
  return date;
};

const parseEndOfDay = (value?: string) => {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  date.setUTCHours(23, 59, 59, 999);
  return date;
};

export const songsRouter = createTRPCRouter({
  getAll: baseProcedure
    .input(getAllSongsInputSchema)
    .query(async ({ input }) => {
      const {
        limit,
        cursor,
        offset: requestedOffset,
        search,
        artistId,
        fromDate,
        toDate,
        minDuration,
        maxDuration,
      } = input;
      const offset = cursor ?? requestedOffset ?? 0;
      const trimmedSearch = search?.trim();
      const normalizedMinDuration = minDuration ?? 0;
      const normalizedMaxDuration = maxDuration;
      const startDate = parseStartOfDay(fromDate);
      const endDate = parseEndOfDay(toDate);
      const whereConditions = [
        trimmedSearch ? ilike(songs.trackName, `%${trimmedSearch}%`) : undefined,
        artistId ? eq(songArtists.artistId, artistId) : undefined,
        startDate ? gte(songs.createdAt, startDate) : undefined,
        endDate ? lte(songs.createdAt, endDate) : undefined,
        minDuration !== undefined ? gte(songs.duration, normalizedMinDuration) : undefined,
        normalizedMaxDuration !== undefined ? lte(songs.duration, normalizedMaxDuration) : undefined,
      ].filter((value) => value !== undefined);

      try {
        const matchingRows = await db
          .select({
            id: songs.id,
            createdAt: songs.createdAt,
          })
          .from(songs)
          .leftJoin(songArtists, eq(songArtists.songId, songs.id))
          .where(whereConditions.length > 0 ? and(...whereConditions) : undefined)
          .groupBy(songs.id, songs.createdAt)
          .orderBy(desc(songs.createdAt), desc(songs.id))
          .limit(limit + 1)
          .offset(offset);

        const hasNextPage = matchingRows.length > limit;
        const paginatedRows = hasNextPage ? matchingRows.slice(0, limit) : matchingRows;
        const songIds = paginatedRows.map((row) => row.id);

        if (songIds.length === 0) {
          return {
            songs: [],
            nextOffset: null,
            nextCursor: null,
          };
        }

        const data = await db.query.songs.findMany({
          where: inArray(songs.id, songIds),
          with: {
            artists: {
              with: {
                artist: true,
              },
              orderBy: (sa, { asc }) => [asc(sa.position)],
            },
          },
          orderBy: (songs, { desc }) => [desc(songs.createdAt)],
        });
        const songMap = new Map(data.map((song) => [song.id, song]));
        const orderedSongs = songIds
          .map((id) => songMap.get(id))
          .filter((song) => song !== undefined);

        return {
          songs: orderedSongs.map((song) => ({
            ...song,
            artists: song.artists?.map((sa) => sa.artist?.name).filter(Boolean) || [],
          })),
          nextOffset: hasNextPage ? offset + limit : null,
          nextCursor: hasNextPage ? offset + limit : null,
        };
      } catch (error) {
        console.error("Error fetching songs in TRPC:", error);
        throw error;
      }
    }),
  listArtists: baseProcedure.query(async () => {
    return db
      .select({
        id: artists.id,
        name: artists.name,
      })
      .from(artists)
      .orderBy(asc(artists.name));
  }),
  getById: baseProcedure
    .input(
      z.object({
        id: z.string().uuid(),
      })
    )
    .query(async ({ input }) => {
      const song = await db.query.songs.findFirst({
        where: eq(songs.id, input.id),
        with: {
          artists: {
            with: {
              artist: true,
            },
            orderBy: (sa, { asc }) => [asc(sa.position)],
          },
        },
      });

      if (!song) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Song not found.",
        });
      }

      return {
        song: {
          id: song.id,
          title: song.trackName,
          trackName: song.trackName,
          albumName: song.albumName ?? undefined,
          coverImage: song.image ?? undefined,
          duration: song.duration,
          createdAt: song.createdAt.toISOString(),
          youtubeId: song.youtubeId,
          r2Key: song.r2Key,
          lastfmId: song.lastfmId ?? undefined,
          normalizedTrackName: song.normalizedTrackName,
          youtubeTitle: song.youtubeTitle ?? undefined,
          artists: song.artists
            .map((entry) => entry.artist)
            .filter((artist): artist is NonNullable<typeof artist> => Boolean(artist))
            .map((artist) => ({
              id: artist.id,
              name: artist.name,
            })),
        },
      };
    }),
  delete: adminProcedure
    .input(
      z.object({
        id: z.string().uuid(),
      })
    )
    .mutation(async ({ input }) => {
      const song = await db.query.songs.findFirst({
        where: eq(songs.id, input.id),
      });

      if (!song) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Song not found.",
        });
      }

      if (!song.r2Key) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Song file key is missing. Deletion was cancelled.",
        });
      }

      try {
        await deleteR2Object(song.r2Key);
      } catch (error) {
        console.error("Failed to delete song file from R2:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to delete the song file from storage. Database record was not removed.",
        });
      }

      try {
        const deletedRows = await db
          .delete(songs)
          .where(eq(songs.id, input.id))
          .returning({ id: songs.id });

        if (deletedRows.length === 0) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Song no longer exists.",
          });
        }
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }

        console.error("Failed to delete song record from database:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Song file was removed, but the database record could not be deleted.",
        });
      }

      return {
        success: true,
      };
    }),
});
