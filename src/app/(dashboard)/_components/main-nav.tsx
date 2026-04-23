"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Music } from "lucide-react";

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

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-4 lg:flex lg:gap-6 ml-6">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 text-sm font-medium transition-colors hover:text-white",
              isActive ? "text-white" : "text-zinc-500"
            )}
          >
            <Icon className={cn("h-4 w-4", isActive ? "text-indigo-500" : "")} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
