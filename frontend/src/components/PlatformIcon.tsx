import {
  YoutubeIcon,
  InstagramIcon,
  TiktokIcon,
  SnapchatIcon,
  NewTwitterIcon,
  MetaIcon,
} from "hugeicons-react";
import type { PlatformId } from "@/lib/platforms";

const ICONS: Record<PlatformId, typeof YoutubeIcon> = {
  youtube: YoutubeIcon,
  instagram: InstagramIcon,
  tiktok: TiktokIcon,
  snapchat: SnapchatIcon,
  twitter: NewTwitterIcon,
  facebook: MetaIcon,
};

export function PlatformIcon({
  platform,
  className,
}: {
  platform: PlatformId;
  className?: string;
}) {
  const Icon = ICONS[platform];
  return <Icon className={className} />;
}
