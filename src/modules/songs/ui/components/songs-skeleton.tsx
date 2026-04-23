import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export function SongsSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48 bg-white/5" />
          <Skeleton className="h-4 w-64 bg-white/5" />
        </div>
        <Skeleton className="hidden h-10 w-32 bg-white/5 sm:block" />
      </div>

      <Card className="bg-white/2 border-white/5 backdrop-blur-xl">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-white/2 border-b border-white/5">
              <TableRow className="hover:bg-transparent border-none">
                <TableHead className="w-[60px]"></TableHead>
                <TableHead>Track Info</TableHead>
                <TableHead>Artist</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Added</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i} className="border-b border-white/5">
                  <TableCell>
                    <Skeleton className="h-8 w-8 rounded-full bg-white/5" />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 rounded bg-white/5" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-32 bg-white/5" />
                        <Skeleton className="h-3 w-24 bg-white/5" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-5 w-20 bg-white/5" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-12 bg-white/5" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-24 bg-white/5" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-8 w-8 rounded bg-white/5" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
