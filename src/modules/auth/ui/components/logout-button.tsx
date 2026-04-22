"use client";

import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth-client";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  return (
    <Button 
      variant="ghost" 
      size="sm" 
      onClick={() => logout()}
      className="text-zinc-400 hover:text-white hover:bg-white/10"
    >
      <LogOut className="h-4 w-4 mr-2" />
      Sign Out
    </Button>
  );
}
