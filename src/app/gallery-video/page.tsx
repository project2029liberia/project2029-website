import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { PageHead } from "@/components/page-opening";
import { photos, visibleVideos } from "@/content/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Gallery & Video", "Project 2029's video, illustration and photography collection.", "/gallery-video");

export default function GalleryVideo() {
  return (
    <>
      <PageHead tone="ink" kicker="Gallery & Video" title={["Look", <span key="c" className="text-gold">closer.</span>]} lead="Pictures carry the message. Nothing plays until you ask it to." />
      <Gallery videos={visibleVideos()} photos={photos} />
    </>
  );
}
