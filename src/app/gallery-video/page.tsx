import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { Stage } from "@/components/page-opening";
import { photos, visibleVideos } from "@/content/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Gallery & Video", "Project 2029's video, illustration and photography collection.", "/gallery-video");

export default function GalleryVideo() {
  return (
    <>
      <Stage tone="ink" form="eye" label="Seventy-three chairs in the shape of an eye. The gold chair is the pupil." title="Look closer." lead="Pictures carry the message. Nothing plays until you ask it to." />
      <Gallery videos={visibleVideos()} photos={photos} />
    </>
  );
}
