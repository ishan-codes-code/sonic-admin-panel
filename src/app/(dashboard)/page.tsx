import { Metadata } from "next";
import { z } from "zod";
import Link from "next/link";
import { 
  Settings, 
  Smartphone, 
  Zap, 
  AlertCircle, 
  ExternalLink,
  Music
} from "lucide-react";

import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { RetryButton } from "./_components/retry-button";

export const metadata: Metadata = {
  title: "Dashboard",
};

const AppConfigSchema = z.object({
  maintenance: z.object({
    enabled: z.boolean(),
    message: z.string().optional(),
  }),
  native: z.object({
    version: z.string(),
    minRequiredVersion: z.string(),
    forceUpdate: z.boolean(),
    updateUrl: z.string().url(),
  }),
  ota: z.object({
    version: z.string(),
    force: z.boolean(),
    message: z.string().optional(),
  }),
});

async function getConfig(): Promise<z.infer<typeof AppConfigSchema> | null> {
  const URL = "https://raw.githubusercontent.com/ishan-codes-code/app-config-sonic/main/app-config.json";
  try {
    const res = await fetch(URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch config");
    
    const json = await res.json();
    const result = AppConfigSchema.safeParse(json);
    
    if (!result.success) {
      console.error("Config validation failed:", result.error.format());
      return null;
    }
    
    return result.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function Home() {
  const config = await getConfig();

  if (!config) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-md border-red-500/20 bg-red-500/5">
          <CardContent className="pt-6 text-center space-y-4">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
            <h2 className="text-xl font-semibold text-white">Failed to load configuration</h2>
            <p className="text-zinc-400 text-sm">
              The remote configuration service is currently unavailable. Please try again later.
            </p>
            <RetryButton />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Dashboard</h2>
          <p className="text-zinc-400">Manage your application configuration and data.</p>
        </div>
        <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white">
          <Link href="/songs">
            <Music className="mr-2 h-4 w-4" />
            Go to Songs
          </Link>
        </Button>
      </div>

      <Card className="border-white/5 bg-white/2 shadow-2xl backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-500" />
            <CardTitle>App Configuration</CardTitle>
          </div>
          <CardDescription className="text-zinc-500">
            Current remote settings for the Sonic application.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Maintenance Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-400">
              <AlertCircle className="w-4 h-4" />
              <h3 className="text-sm font-medium uppercase tracking-wider">Maintenance</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between p-3 rounded-none border border-white/5 bg-white/2">
                <span className="text-sm text-zinc-400">Status</span>
                <Badge variant={config.maintenance.enabled ? "destructive" : "secondary"}>
                  {config.maintenance.enabled ? "Enabled" : "Disabled"}
                </Badge>
              </div>
              <div className="p-3 rounded-none border border-white/5 bg-white/2">
                <span className="text-xs text-zinc-500 block mb-1">Maintenance Message</span>
                <p className="text-sm text-zinc-200">{config.maintenance.message}</p>
              </div>
            </div>
          </section>

          <Separator className="bg-white/5" />

          {/* Native App Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-400">
              <Smartphone className="w-4 h-4" />
              <h3 className="text-sm font-medium uppercase tracking-wider">Native App</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              <div className="p-3 rounded-none border border-white/5 bg-white/2">
                <span className="text-xs text-zinc-500 block mb-1">App Version</span>
                <p className="text-lg font-mono text-white">{config.native.version}</p>
              </div>
              <div className="p-3 rounded-none border border-white/5 bg-white/2">
                <span className="text-xs text-zinc-500 block mb-1">Min Required</span>
                <p className="text-lg font-mono text-white">{config.native.minRequiredVersion}</p>
              </div>
              <div className="flex items-center justify-between p-3 rounded-none border border-white/5 bg-white/2">
                <span className="text-sm text-zinc-400">Force Update</span>
                <Badge variant={config.native.forceUpdate ? "destructive" : "secondary"}>
                  {config.native.forceUpdate ? "Yes" : "No"}
                </Badge>
              </div>
            </div>
            <div className="p-3 rounded-none border border-white/5 bg-white/2 overflow-hidden">
              <span className="text-xs text-zinc-500 block mb-1">Update URL</span>
              <a 
                href={config.native.updateUrl} 
                target="_blank" 
                rel="noreferrer"
                className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors break-all"
              >
                {config.native.updateUrl}
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </section>

          <Separator className="bg-white/5" />

          {/* OTA Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-400">
              <Zap className="w-4 h-4" />
              <h3 className="text-sm font-medium uppercase tracking-wider">Over The Air (OTA)</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="p-3 rounded-none border border-white/5 bg-white/2">
                <span className="text-xs text-zinc-500 block mb-1">OTA Version</span>
                <p className="text-lg font-mono text-white">{config.ota.version}</p>
              </div>
              <div className="flex items-center justify-between p-3 rounded-none border border-white/5 bg-white/2">
                <span className="text-sm text-zinc-400">Force Update</span>
                <Badge variant={config.ota.force ? "destructive" : "secondary"}>
                  {config.ota.force ? "Yes" : "No"}
                </Badge>
              </div>
            </div>
            <div className="p-3 rounded-none border border-white/5 bg-white/2">
              <span className="text-xs text-zinc-500 block mb-1">OTA Message</span>
              <p className="text-sm text-zinc-200">{config.ota.message}</p>
            </div>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}