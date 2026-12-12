"use client";

import { useState } from "react";
import type { PlatformConfig } from "@/lib/platforms";

interface VideoFormat {
  label: string;
  format_id: string;
  type: "video" | "audio";
}

interface VideoInfo {
  title: string;
  thumbnail: string;
  duration: string;
  platform: string;
  uploader: string;
  formats: VideoFormat[];
}

export function Downloader({ platform }: { platform: PlatformConfig }) {
  const [url, setUrl] = useState("");
  const [isFetching, setIsFetching] = useState(false);
  const [info, setInfo] = useState<VideoInfo | null>(null);
  const [selected, setSelected] = useState<VideoFormat | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<string>("downloading");
  const [success, setSuccess] = useState<string | null>(null);

  async function fetchInfo() {
    const trimmed = url.trim();
    if (!trimmed) {
      setError("Please paste a video URL first.");
      return;
    }
    setError(null);
    setSuccess(null);
    setInfo(null);
    setIsFetching(true);
    try {
      const res = await fetch("/api/info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to fetch video info.");
        return;
      }
      setInfo(data);
      setSelected(data.formats?.[0] ?? null);
    } catch {
      setError("Server not reachable. Make sure the backend is running.");
    } finally {
      setIsFetching(false);
    }
  }

  async function startDownload() {
    if (!info || !selected) return;
    setError(null);
    setSuccess(null);
    setIsDownloading(true);
    setProgress(0);
    setPhase("downloading");

    try {
      const startRes = await fetch("/api/download/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          format_id: selected.format_id,
          type: selected.type,
        }),
      });
      const startData = await startRes.json().catch(() => ({}));
      if (!startRes.ok || !startData.jobId) {
        throw new Error(startData.error || "Could not start download.");
      }

      await new Promise<void>((resolve, reject) => {
        const source = new EventSource(`/api/download/progress/${startData.jobId}`);
        source.onmessage = (event) => {
          const data = JSON.parse(event.data);
          if (data.status === "error") {
            source.close();
            reject(new Error(data.error || "Download failed."));
            return;
          }
          setPhase(data.phase);
          setProgress(data.percent);
          if (data.status === "done") {
            source.close();
            resolve();
          }
        };
        source.onerror = () => {
          source.close();
          reject(new Error("Lost connection to server."));
        };
      });

      const fileRes = await fetch(`/api/download/file/${startData.jobId}`);
      if (!fileRes.ok) {
        const err = await fileRes.json().catch(() => ({ error: "Download failed." }));
        throw new Error(err.error || "Download failed.");
      }
      const blob = await fileRes.blob();
      const ext = selected.type === "audio" ? "mp3" : "mp4";
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `anydownloader_${Date.now()}.${ext}`;
      a.click();
      URL.revokeObjectURL(a.href);

      setProgress(100);
      setSuccess("Download complete! File saved to your device.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Download failed.");
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchInfo()}
            placeholder={`Paste a ${platform.name} link here...`}
            className="flex-1 rounded-2xl border border-black/10 bg-zinc-50 px-4 py-3.5 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-900"
          />
          <button
            onClick={fetchInfo}
            disabled={isFetching}
            className="shrink-0 rounded-2xl bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60"
          >
            {isFetching ? "Checking..." : "Download"}
          </button>
        </div>

        {error && (
          <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-600">
            {error}
          </p>
        )}
        {success && (
          <p className="mt-3 rounded-xl bg-green-50 px-4 py-2.5 text-sm text-green-700">
            ✅ {success}
          </p>
        )}

        {info && (
          <div className="mt-5 border-t border-black/5 pt-5">
            <div className="flex items-center gap-3">
              {info.thumbnail && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={info.thumbnail}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-900">{info.title}</p>
                <p className="truncate text-xs text-zinc-500">
                  {[info.uploader, info.duration].filter(Boolean).join(" · ")}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Choose format
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {info.formats.map((fmt) => (
                <button
                  key={fmt.format_id}
                  onClick={() => setSelected(fmt)}
                  className={[
                    "truncate rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition",
                    selected?.format_id === fmt.format_id
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-black/10 bg-zinc-50 text-zinc-700 hover:border-zinc-300",
                  ].join(" ")}
                >
                  {fmt.label}
                </button>
              ))}
            </div>

            <button
              onClick={startDownload}
              disabled={isDownloading || !selected}
              className="mt-5 w-full rounded-2xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60"
            >
              {isDownloading ? "Downloading..." : "Download"}
            </button>

            {isDownloading && (
              <div className="mt-3">
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                  <div
                    className="h-full rounded-full bg-zinc-900 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-1.5 text-center text-xs text-zinc-500">
                  {phase === "encoding" ? "Encoding" : "Downloading"}... {progress}%
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
