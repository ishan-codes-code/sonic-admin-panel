"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, LayoutDashboard, Music } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const items = [
  {
    label: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Songs",
    href: "/songs",
    icon: Music,
  },
];

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 lg:hidden"
        >
          <Menu className="h-6 w-6 text-zinc-400" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="border-white/5 bg-zinc-950 p-0 text-white">
        <SheetHeader className="border-b border-white/5 px-6 py-3">
          <SheetTitle className="text-left flex items-center h-7">
            <Link
              href="/"
              className="flex items-center gap-2"
              onClick={() => setOpen(false)}
            >
              <span className="text-xl font-bold tracking-tight text-white">
                Sonic <span className="text-indigo-500">Admin</span>
              </span>
            </Link>
          </SheetTitle>
        </SheetHeader>
        <div className="flex flex-col space-y-2 p-6">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-none px-3 py-4 text-sm font-medium transition-all hover:bg-white/5",
                  isActive 
                    ? "bg-indigo-500/10 text-white border-r-2 border-indigo-500" 
                    : "text-zinc-400 hover:text-white"
                )}
                onClick={() => setOpen(false)}
              >
                <Icon className={cn("h-5 w-5", isActive ? "text-indigo-500" : "")} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
}
