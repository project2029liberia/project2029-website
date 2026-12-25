import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { Lines } from "@/components/page-opening";
import { photos, visibleVideos } from "@/content/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Gallery & Video", "Project 2029's video, illustration and photography collection.", "/gallery-video");

export default function GalleryVideo() {
  return (
    <>
      <header className="on-dark bg-ink text-parchment">
        <div className="wrap py-14">
          <p className="t-kicker text-gold">Gallery &amp; Video</p>
          <h1 className="mt-5 font-shout text-[clamp(3.75rem,14vw,12.5rem)] uppercase leading-[0.9]"><Lines lines={["Look", <span key="c" className="text-gold">closer.</span>]} /></h1>
          <p className="t-lead rise mt-6 max-w-xl" style={{ "--d": "0.25s" } as React.CSSProperties}>Pictures carry the message. Nothing plays until you ask it to.</p>
        </div>
      </header>
      <Gallery videos={visibleVideos()} photos={photos} />
    </>
  );
}
