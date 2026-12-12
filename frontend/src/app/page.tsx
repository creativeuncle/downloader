import type { Metadata } from "next";
import { PLATFORMS } from "@/lib/platforms";
import { PlatformPage } from "@/components/PlatformPage";

const HOME_TITLE =
  "Any Downloader | Free Online Video Downloader – Download Videos from Any Platform";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description:
    "Download videos from YouTube, Instagram, TikTok, Snapchat, Twitter/X, Facebook, Pinterest and Reddit for free. No app, no sign-up.",
};

// The homepage gets its own <h1>/title (set above) instead of a specific
// platform's — each platform still has its own dedicated page (see
// /[platform]-video-downloader) with its own <h1> and <title> for SEO.
const homePlatform = {
  ...PLATFORMS[0],
  name: "video",
  heading: "Free Online Video Downloader",
  tagline:
    "Paste any link from YouTube, Instagram, TikTok, Snapchat, Twitter/X, Facebook, Pinterest or Reddit — download instantly, free.",
};

export default function Home() {
  return <PlatformPage platform={homePlatform} />;
}
