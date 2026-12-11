import { PLATFORMS, type PlatformConfig } from "@/lib/platforms";
import { PlatformIcon } from "./PlatformIcon";
import { Downloader } from "./Downloader";

export function PlatformPage({ platform }: { platform: PlatformConfig }) {
  return (
    <main className="flex flex-1 flex-col items-center px-4 pb-20 pt-16 sm:pt-24">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-1.5 text-xs font-medium text-zinc-600 shadow-sm">
        <PlatformIcon platform={platform.id} className="h-3.5 w-3.5" />
        Works with all platforms — free, no sign-up
      </div>

      <h1 className="max-w-3xl text-center text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-6xl">
        {platform.heading}
      </h1>
      <p className="mt-5 max-w-xl text-center text-base text-zinc-500 sm:text-lg">
        {platform.tagline}
      </p>

      <div className="mt-10 w-full">
        <Downloader platform={platform} />
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-center gap-2">
        {PLATFORMS.map((p) => (
          <span
            key={p.id}
            className="flex items-center gap-1.5 rounded-full border border-black/5 bg-white px-3 py-1.5 text-xs font-medium text-zinc-500"
          >
            <PlatformIcon platform={p.id} className="h-3.5 w-3.5" />
            {p.tabLabel}
          </span>
        ))}
      </div>
    </main>
  );
}
