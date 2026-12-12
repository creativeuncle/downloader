"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PLATFORMS } from "@/lib/platforms";
import { PlatformIcon } from "./PlatformIcon";

export function TabsNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-7xl px-4">
      <nav className="flex items-center justify-between gap-2 rounded-full border border-black/5 bg-white/90 px-2 py-2 shadow-[0_8px_30px_rgb(0,0,0,0.08)] backdrop-blur">
        <Link
          href="/"
          className="shrink-0 rounded-full px-3 py-2 text-sm font-extrabold tracking-tight text-zinc-900"
        >
          Any<span className="text-orange-500">Downloader</span>
        </Link>

        <div className="flex items-center gap-1 overflow-x-auto">
          {PLATFORMS.map((p) => {
            const href = `/${p.slug}`;
            const active = pathname === href;
            return (
              <Link
                key={p.id}
                href={href}
                className={[
                  "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900",
                ].join(" ")}
              >
                <PlatformIcon platform={p.id} className="h-4 w-4" />
                {p.tabLabel}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
