import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { ErrorBoundary } from "@/components/error-boundary";
import { SongDetailSkeleton } from "@/modules/songs/ui/components/song-detail-skeleton";
import { SongDetailView } from "@/modules/songs/ui/views/song-detail-view";
import { createCallerFactory, createTRPCContext } from "@/trpc/init";
import { appRouter } from "@/trpc/routers/_app";
import { getQueryClient, trpc } from "@/trpc/server";

export const dynamic = "force-dynamic";

export default async function SongDetailPage(props: PageProps<"/songs/[songId]">) {
  const { songId } = await props.params;
  const queryClient = getQueryClient();
  const ctx = await createTRPCContext();
  const caller = createCallerFactory(appRouter)(ctx);
  const songData = await caller.songs.getById({ id: songId });

  queryClient.setQueryData(trpc.songs.getById.queryKey({ id: songId }), songData);

  return (
    <div className="min-h-screen p-0">
      <ErrorBoundary>
        <Suspense fallback={<SongDetailSkeleton />}>
          <HydrationBoundary state={dehydrate(queryClient)}>
            <SongDetailView songId={songId} />
          </HydrationBoundary>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
