import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TabsNav } from "@/components/TabsNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Any Downloader — Free Video Downloader",
    template: "%s",
  },
  description:
    "Download videos from YouTube, Instagram, TikTok, Snapchat, Twitter/X and Facebook for free. No app, no sign-up.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body className="min-h-full flex flex-col">
        <TabsNav />
        {children}
      </body>
    </html>
  );
}
