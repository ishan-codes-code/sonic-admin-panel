'use client';

import React, { useState } from "react";
import { Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useDeleteSong } from "../hooks/use-delete-song";

type DeleteSongDialogProps = {
  songId: string;
  songTitle: string;
  trigger: React.ReactNode;
  onDeleted?: () => void;
};

export function DeleteSongDialog({
  songId,
  songTitle,
  trigger,
  onDeleted,
}: DeleteSongDialogProps) {
  const [open, setOpen] = useState(false);
  const deleteSong = useDeleteSong({
    onSuccess: () => {
      setOpen(false);
      onDeleted?.();
    },
  });

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent className="border-white/10 bg-zinc-950 text-white">
        <AlertDialogHeader>
          <AlertDialogMedia className="border border-red-500/20 bg-red-500/10 text-red-300">
            <Trash2 className="h-5 w-5" />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete &quot;{songTitle}&quot;?</AlertDialogTitle>
          <AlertDialogDescription className="max-w-sm text-zinc-400">
            Are you sure you want to delete this song? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={deleteSong.isPending}
            className="border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={deleteSong.isPending}
            onClick={(event) => {
              event.preventDefault();
              deleteSong.mutate({ id: songId });
            }}
          >
            {deleteSong.isPending ? "Deleting..." : "Delete Song"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
