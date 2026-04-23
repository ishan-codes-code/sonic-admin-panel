import Link from "next/link";
import { LogoutButton } from "@/modules/auth/ui/components/logout-button";
import { MainNav } from "./_components/main-nav";
import { MobileNav } from "./_components/mobile-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <header className="border-b border-white/5 bg-white/[0.02] backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-3 sm:h-16 sm:px-6">
          <div className="flex items-center">
            <MobileNav />
            <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                Sonic <span className="text-indigo-500">Admin</span>
              </h1>
            </Link>
            <MainNav />
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-3 py-4 sm:px-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
