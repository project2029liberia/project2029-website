import { NextResponse } from "next/server";
import { youtubeChannelId } from "@/content/site";
import { isChannelId, parseFeed, type ChannelVideo } from "@/lib/youtube";

// Refreshed hourly, so new uploads appear without a redeploy.
export const revalidate = 3600;

export async function GET() {
  const configured = process.env.YOUTUBE_CHANNEL_ID || youtubeChannelId;
  const channelId = isChannelId(configured) ? configured : null;
  let videos: ChannelVideo[] = [];
  let unavailable = false;
  if (channelId) {
    try {
      const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
        next: { revalidate },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`Feed responded ${res.status}`);
      videos = parseFeed(await res.text());
    } catch (error) {
      // The player falls back to the channel's uploads playlist.
      unavailable = true;
      console.error("Video feed unavailable", error instanceof Error ? error.message : error);
    }
  }
  return NextResponse.json({ channelId, videos, unavailable });
}
