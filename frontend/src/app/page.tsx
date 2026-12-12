import type { Metadata } from "next";
import { PLATFORMS } from "@/lib/platforms";
import { PlatformPage } from "@/components/PlatformPage";

export const metadata: Metadata = {
  title: "Any Downloader — Free Video Downloader for YouTube, Instagram, TikTok & More",
  description:
    "Download videos from YouTube, Instagram, TikTok, Snapchat, Twitter/X and Facebook for free. No app, no sign-up.",
};

export default function Home() {
  // Default/home view uses the YouTube platform config for its hero copy —
  // each platform has its own dedicated page (see /[platform]-video-downloader)
  // with its own <h1> and <title> for SEO.
  return <PlatformPage platform={PLATFORMS[0]} />;
}
