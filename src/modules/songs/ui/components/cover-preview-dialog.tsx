"use client";

import Image from "next/image";
import { X } from "lucide-react";
import * as React from "react";
import { useEffect } from "react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface CoverPreviewDialogProps {
  image: string;
  trackName: string;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function CoverPreviewDialog({
  image,
  trackName,
  trigger,
  open,
  onOpenChange,
}: CoverPreviewDialogProps) {
  // Handle back button to close modal on mobile
  useEffect(() => {
    if (open) {
      window.history.pushState({ dialogOpen: true }, "");
      
      const handlePopState = () => {
        onOpenChange?.(false);
      };

      window.addEventListener("popstate", handlePopState);
      return () => {
        window.removeEventListener("popstate", handlePopState);
        // If the dialog is closed manually, we might still have the extra state in history
        // but popstate only fires on back/forward navigation.
      };
    }
  }, [open, onOpenChange]);

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen && open) {
      // If we are closing manually (not via back button), we should go back in history
      // to remove the extra state we pushed.
      if (window.history.state?.dialogOpen) {
        window.history.back();
      }
    }
    onOpenChange?.(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger && (
        <DialogTrigger asChild onClick={(e) => e.stopPropagation()}>
          {trigger}
        </DialogTrigger>
      )}
      <DialogContent
        className="max-w-none border-none bg-transparent p-0 shadow-none ring-0 focus:ring-0 sm:max-w-none"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">Cover Preview: {trackName}</DialogTitle>
        <div className="relative flex h-screen w-screen items-center justify-center bg-black/80 backdrop-blur-md">
          {/* Main Image */}
          <div className="relative h-full w-full max-w-[95vw] max-h-[95vh] p-4 flex items-center justify-center">
             <div className="relative h-full w-full">
                <Image
                  src={image}
                  alt={trackName}
                  fill
                  className="object-contain"
                  priority
                  unoptimized
                />
             </div>
          </div>

          {/* Close Button */}
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4 z-50 h-10 w-10 text-white/70 hover:text-white hover:bg-white/10"
            >
              <X className="h-6 w-6" />
            </Button>
          </DialogTrigger>
        </div>
      </DialogContent>
    </Dialog>
  );
}
