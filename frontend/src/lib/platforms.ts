export type PlatformId =
  | "youtube"
  | "instagram"
  | "tiktok"
  | "snapchat"
  | "twitter"
  | "facebook"
  | "pinterest"
  | "reddit";

export interface PlatformConfig {
  id: PlatformId;
  slug: string;
  name: string;
  /** Short label used in the tab bar */
  tabLabel: string;
  /** <h1> on the platform's own page */
  heading: string;
  /** Sub-heading under the <h1> */
  tagline: string;
  /** <title> for SEO */
  seoTitle: string;
  /** meta description for SEO */
  seoDescription: string;
  accent: string;
}

export const PLATFORMS: PlatformConfig[] = [
  {
    id: "youtube",
    slug: "youtube-video-downloader",
    name: "YouTube",
    tabLabel: "YouTube",
    heading: "YouTube Video Downloader",
    tagline: "Paste any YouTube link and download the video in HD, 4K or MP3 — free, no sign-up.",
    seoTitle: "YouTube Video Downloader — Download YouTube Videos Free | Any Downloader",
    seoDescription:
      "Download YouTube videos in HD, 4K or MP3 for free. No app, no sign-up — just paste the link and download.",
    accent: "#FF0000",
  },
  {
    id: "instagram",
    slug: "instagram-video-downloader",
    name: "Instagram",
    tabLabel: "Instagram",
    heading: "Instagram Video Downloader",
    tagline: "Download Instagram Reels, videos and posts in one click — free, no watermark.",
    seoTitle: "Instagram Video & Reels Downloader — Free, No Watermark | Any Downloader",
    seoDescription:
      "Download Instagram Reels and videos for free, no watermark, no app required. Paste the link and download instantly.",
    accent: "#E1306C",
  },
  {
    id: "tiktok",
    slug: "tiktok-video-downloader",
    name: "TikTok",
    tabLabel: "TikTok",
    heading: "TikTok Video Downloader",
    tagline: "Save any TikTok video to your device — free, fast, no watermark.",
    seoTitle: "TikTok Video Downloader — Download TikTok Videos Without Watermark | Any Downloader",
    seoDescription:
      "Download TikTok videos for free without the watermark. Paste a TikTok link and download in seconds.",
    accent: "#69C9D0",
  },
  {
    id: "snapchat",
    slug: "snapchat-video-downloader",
    name: "Snapchat",
    tabLabel: "Snapchat",
    heading: "Snapchat Video Downloader",
    tagline: "Download public Snapchat Spotlight & Story videos for free.",
    seoTitle: "Snapchat Spotlight & Story Downloader — Free | Any Downloader",
    seoDescription:
      "Download public Snapchat Spotlight and Story videos for free. Paste the link and save it to your device.",
    accent: "#FFFC00",
  },
  {
    id: "twitter",
    slug: "twitter-video-downloader",
    name: "Twitter/X",
    tabLabel: "Twitter/X",
    heading: "Twitter (X) Video Downloader",
    tagline: "Download videos and GIFs from any Tweet on X — free, no login needed.",
    seoTitle: "Twitter (X) Video Downloader — Download Videos from Tweets | Any Downloader",
    seoDescription:
      "Download videos and GIFs from X (Twitter) posts for free. No login, no app — just paste the tweet link.",
    accent: "#1DA1F2",
  },
  {
    id: "facebook",
    slug: "facebook-video-downloader",
    name: "Facebook",
    tabLabel: "Facebook",
    heading: "Facebook Video Downloader",
    tagline: "Download public Facebook videos and Reels for free, in HD.",
    seoTitle: "Facebook Video Downloader — Download Facebook Videos Free | Any Downloader",
    seoDescription:
      "Download public Facebook videos and Reels for free in HD. Paste the Facebook link and download instantly.",
    accent: "#1877F2",
  },
  {
    id: "pinterest",
    slug: "pinterest-video-downloader",
    name: "Pinterest",
    tabLabel: "Pinterest",
    heading: "Pinterest Video Downloader",
    tagline: "Download Pinterest videos and Pins in one click — free, no watermark.",
    seoTitle: "Pinterest Video Downloader — Download Pinterest Videos Free | Any Downloader",
    seoDescription:
      "Download Pinterest videos and Pins for free, no sign-up required. Paste the Pin link and download instantly.",
    accent: "#E60023",
  },
  {
    id: "reddit",
    slug: "reddit-video-downloader",
    name: "Reddit",
    tabLabel: "Reddit",
    heading: "Reddit Video Downloader",
    tagline: "Download Reddit videos from any post — free, fast, no login needed.",
    seoTitle: "Reddit Video Downloader — Download Reddit Videos Free | Any Downloader",
    seoDescription:
      "Download videos from any Reddit post for free. No login, no app — just paste the Reddit link and download.",
    accent: "#FF4500",
  },
];

export function getPlatform(id: PlatformId): PlatformConfig {
  return PLATFORMS.find((p) => p.id === id)!;
}

export function getPlatformBySlug(slug: string): PlatformConfig | undefined {
  return PLATFORMS.find((p) => p.slug === slug);
}
