import type { Metadata } from "next";
import { getPlatform } from "@/lib/platforms";
import { PlatformPage } from "@/components/PlatformPage";

const platform = getPlatform("snapchat");

export const metadata: Metadata = {
  title: platform.seoTitle,
  description: platform.seoDescription,
};

export default function Page() {
  return <PlatformPage platform={platform} />;
}
