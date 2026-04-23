'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { useTRPC } from "@/trpc/client";

type UseDeleteSongOptions = {
  onSuccess?: () => void;
};

export function useDeleteSong(options?: UseDeleteSongOptions) {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.songs.delete.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: trpc.songs.pathKey() });
        toast.success("Song deleted successfully.");
        options?.onSuccess?.();
      },
      onError: (error) => {
        toast.error(error.message || "Failed to delete song.");
      },
    })
  );
}

