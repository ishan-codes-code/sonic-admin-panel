import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import { TRPCReactProvider } from "@/trpc/client";

const fontMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });


export const metadata: Metadata = {
  title: {
    default: "Sonic Admin",
    template: "%s | Sonic Admin",
  },
  description: "Management dashboard for Sonic application config, songs, and artists.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <TRPCReactProvider>
      <html lang="en" suppressHydrationWarning className={fontMono.variable}>
        <body
          className="antialiased font-mono"
        >
          <ThemeProvider>
            <TooltipProvider>
              {children}
              <Toaster />
            </TooltipProvider>
          </ThemeProvider>
        </body>
      </html>

    </TRPCReactProvider>
  );
}