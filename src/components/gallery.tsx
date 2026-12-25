"use client";

import { ChevronLeft, ChevronRight, Expand, Play, VideoOff, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { illustrations } from "@/content/illustrations";
import type { Photo, Video } from "@/content/media";

const categories = ["All", "Video", "Illustrations", "Photography"] as const;
const art = Object.values(illustrations);

export function Gallery({ videos, photos }: { videos: Video[]; photos: Photo[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [index, setIndex] = useState(0);
  const [video, setVideo] = useState<Video | null>(null);
  const lightbox = useRef<HTMLDialogElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const show = (c: string) => category === "All" || category === c;
  const items = [
    ...art.map((a) => ({ key: a.id, src: a.src, alt: a.alt, caption: `Illustration. ${a.caption}` })),
    ...photos.map((p) => ({ key: p.id, src: { src: p.src, width: p.width, height: p.height }, alt: p.alt, caption: `${p.caption}. ${p.place}, ${p.date}. Used with consent` })),
  ];
  const current = items[index]!;
  const step = (d: number) => setIndex((i) => (i + d + items.length) % items.length);
  const open = (i: number) => { setIndex(i); lightbox.current?.showModal(); };
  const play = (v: Video) => { setVideo(v); viewer.current?.showModal(); };

  return (
    <>
      <div className="wrap pt-10">
        <div role="group" aria-label="Show category" className="flex flex-wrap gap-2 text-navy">
          {categories.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>

      {show("Video") && (
        <section aria-labelledby="video-heading" className="wrap section">
          <h2 id="video-heading" className="t-display text-navy">Screening room</h2>
          {videos.length === 0 ? (
            <div className="on-dark mt-8 flex aspect-[4/3] flex-col items-center justify-center bg-ink p-6 text-center text-parchment sm:aspect-[21/9]">
              <VideoOff aria-hidden="true" size={40} className="text-gold" />
              <p className="t-statement mt-4">No videos published yet.</p>
              <p className="mt-2 max-w-md">When they are, they will load only when you press play, to save your data.</p>
            </div>
          ) : (
            <ul className="mt-8 grid gap-6 md:grid-cols-6">
              {videos.map((v, i) => (
                <li key={v.id} className={i === 0 ? "md:col-span-6" : "md:col-span-2"}>
                  <button type="button" onClick={() => play(v)} className={`on-dark group flex w-full flex-col items-center justify-center bg-ink p-6 text-parchment ${i === 0 ? "aspect-video md:aspect-[21/9]" : "aspect-video"}`}>
                    <span className="flex size-16 items-center justify-center rounded-full bg-red text-white transition-transform group-hover:scale-110"><Play aria-hidden="true" /></span>
                    <span className="t-subhead mt-4">{v.title}</span>
                    <span className="t-caption mt-1">{v.description}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {show("Illustrations") && (
        <section aria-labelledby="art-heading" className="bg-white">
          <div className="wrap section">
            <h2 id="art-heading" className="t-display text-navy">Illustration gallery</h2>
            <p className="t-statement mt-4 max-w-[32em]">Screen-print scenes of issues and ideas. They are drawings, not photographs of real events.</p>
            <ul className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
              {art.map((a, i) => (
                <li key={a.id} className={`mb-7 break-inside-avoid ${["", "-rotate-[0.7deg]", "rotate-[0.6deg]"][i % 3]}`}>
                  <button type="button" onClick={() => open(i)} className={`group relative block w-full overflow-hidden text-left ${a.id === "raised-hands" ? "bg-parchment" : ""}`}>
                    <Image src={a.src} alt={a.alt} sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 90vw" className="h-auto w-full" />
                    <span className="absolute right-2 top-2 flex size-11 items-center justify-center bg-parchment text-navy"><Expand aria-hidden="true" size={18} /></span>
                    <span className="sr-only">Open larger view</span>
                  </button>
                  <p className="t-caption mt-2"><b>Illustration</b> {a.caption}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {show("Photography") && (
        <section aria-labelledby="photo-heading" className={photos.length ? "" : "on-dark bg-green text-white"}>
          <div className="wrap section">
          <h2 id="photo-heading" className={photos.length ? "t-display text-navy" : "t-lead"}>Photography</h2>
          {photos.length === 0 ? (
            <div className="mt-4 grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 md:grid-cols-2">
              <p className="t-display">No photographs yet. We will not borrow faces.</p>
              <p className="t-statement max-w-[32em]">Project 2029 publishes photographs of people only with their recorded consent, and with a guardian&apos;s consent for anyone under 18. Each one will carry its place and date.</p>
            </div>
          ) : (
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p, i) => (
                <li key={p.id}>
                  <button type="button" className="block w-full" onClick={() => open(art.length + i)}>
                    <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 64rem) 30vw, 90vw" className="h-auto w-full" />
                  </button>
                  <p className="t-caption mt-2">{p.caption}. {p.place}, {p.date}. Used with consent</p>
                </li>
              ))}
            </ul>
          )}
          </div>
        </section>
      )}

      <dialog ref={lightbox} aria-label="Image viewer" onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onClick={(e) => e.target === lightbox.current && lightbox.current?.close()}
        className="on-dark m-auto w-[min(70rem,94vw)] max-w-none bg-ink p-3 text-parchment sm:p-5">
        <div className="flex justify-end">
          <button type="button" autoFocus className="flex size-12 items-center justify-center" onClick={() => lightbox.current?.close()}><X aria-hidden="true" /><span className="sr-only">Close viewer</span></button>
        </div>
        <Image key={current.key} src={current.src} alt={current.alt} sizes="94vw" className={`mx-auto h-auto max-h-[68dvh] w-auto max-w-full ${current.key === "raised-hands" ? "bg-parchment" : ""}`} />
        <div className="mt-3 flex items-center justify-between gap-3">
          <button type="button" className="flex size-12 flex-none items-center justify-center border-2 border-parchment" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /><span className="sr-only">Previous image</span></button>
          <p aria-live="polite" className="t-caption text-center">{current.caption} ({index + 1} of {items.length})</p>
          <button type="button" className="flex size-12 flex-none items-center justify-center border-2 border-parchment" onClick={() => step(1)}><ChevronRight aria-hidden="true" /><span className="sr-only">Next image</span></button>
        </div>
      </dialog>

      <dialog ref={viewer} aria-labelledby="viewer-title" onClose={() => setVideo(null)} className="on-dark m-auto w-[min(60rem,94vw)] max-w-none bg-ink p-3 text-parchment sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 id="viewer-title" className="t-subhead">{video?.title}</h2>
          <button type="button" autoFocus className="flex size-12 flex-none items-center justify-center" onClick={() => viewer.current?.close()}><X aria-hidden="true" /><span className="sr-only">Close video</span></button>
        </div>
        {video && (video.youtubeId ? <VideoFrame key={video.id} video={video} /> : (
          <div className="flex aspect-video flex-col items-center justify-center p-4 text-center">
            <VideoOff aria-hidden="true" size={36} className="text-gold" />
            <p className="t-subhead mt-3">This video is not available yet.</p>
          </div>
        ))}
        <p className="t-caption mt-3">{video?.description}</p>
      </dialog>
    </>
  );
}

/** Privacy-enhanced embed, created only after the visitor asks for it. */
function VideoFrame({ video }: { video: Video }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative mt-2 aspect-video">
      {!loaded && <p role="status" className="absolute inset-0 flex items-center justify-center">Loading video…</p>}
      <iframe className="relative h-full w-full" onLoad={() => setLoaded(true)} title={video.title}
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId!)}?rel=0`}
        allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </div>
  );
}
