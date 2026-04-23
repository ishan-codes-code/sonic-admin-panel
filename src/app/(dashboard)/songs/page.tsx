import { Metadata } from "next";
import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { getQueryClient, trpc } from "@/trpc/server";
import { createTRPCContext, createCallerFactory } from "@/trpc/init";
import { appRouter } from "@/trpc/routers/_app";
import { SongsView } from "@/modules/songs/ui/views/songs-view";
import { SongsSkeleton } from "@/modules/songs/ui/components/songs-skeleton";
import { ErrorBoundary } from "@/components/error-boundary";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Songs",
};

export default async function SongsPage() {
  const queryClient = getQueryClient();
  const ctx = await createTRPCContext();
  const caller = createCallerFactory(appRouter)(ctx);
  const defaultInput = { limit: 20, offset: 0 };
  
  const [initialData, artistOptions] = await Promise.all([
    caller.songs.getAll(defaultInput),
    caller.songs.listArtists(),
  ]);

  queryClient.setQueryData(
    [["songs", "getAll"], { input: defaultInput, type: "infinite" }],
    {
      pages: [initialData],
      pageParams: [0],
    }
  );
  queryClient.setQueryData(trpc.songs.listArtists.queryKey(), artistOptions);

  return (
    <div className="min-h-screen p-0">
      <ErrorBoundary>
        <Suspense fallback={<SongsSkeleton />}>
          <HydrationBoundary state={dehydrate(queryClient)}>
            <SongsView />
          </HydrationBoundary>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
