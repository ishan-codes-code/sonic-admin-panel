import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function SongDetailSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-32 bg-white/5" />
        <Skeleton className="h-4 w-40 bg-white/5" />
      </div>

      <Card className="border-white/5 bg-white/2 shadow-2xl backdrop-blur-xl">
        <CardContent className="space-y-4 p-3 sm:space-y-6 sm:p-5">
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-[280px_1fr]">
            <Skeleton className="aspect-video w-full bg-white/5" />
            <div className="space-y-4">
              <Skeleton className="h-6 w-32 bg-white/5" />
              <Skeleton className="h-12 w-3/4 bg-white/5" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-24 bg-white/5" />
                <Skeleton className="h-6 w-20 bg-white/5" />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <Skeleton className="h-20 bg-white/5" />
                <Skeleton className="h-20 bg-white/5" />
                <Skeleton className="h-20 bg-white/5" />
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Skeleton className="h-56 bg-white/5" />
            <Skeleton className="h-56 bg-white/5" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
