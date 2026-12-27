"use client";

import { ArrowUpRight, ChevronDown, Play, VideoOff } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { uploadsPlaylistId, type ChannelVideo } from "@/lib/youtube";
import { Logo, Stripes } from "./brand";

interface Feed { channelId: string | null; videos: ChannelVideo[]; unavailable?: boolean }

// Wide enough for the open player to sit in the margin beside the page content.
const ROOMY = "(min-width: 115rem) and (min-height: 44rem)";
const watchRoomy = (notify: () => void) => {
  const query = window.matchMedia(ROOMY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

const MIN_WIDTH = 256;
/** Widest the player may be while the whole video still fits on screen. */
const maxWidth = () => Math.max(MIN_WIDTH, Math.round(Math.min(720, window.innerWidth - 24, ((window.innerHeight - 232) * 16) / 9)));

// The player is anchored bottom-left, so it grows by dragging right or up.
const handles = {
  right: "-right-2 bottom-0 top-5 w-4 cursor-ew-resize",
  top: "-top-2 left-0 right-5 h-4 cursor-ns-resize",
  corner: "-right-2 -top-2 size-6 cursor-nesw-resize",
} as const;

/** Collapsible, resizable player for recent uploads, fixed to the bottom-left of the screen. */
export function VideoDock() {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [width, setWidth] = useState(MIN_WIDTH);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number; width: number } | null>(null);
  const roomy = useSyncExternalStore(watchRoomy, () => window.matchMedia(ROOMY).matches, () => false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    fetch("/api/videos")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setFeed)
      .catch(() => setFeed({ channelId: null, videos: [] }));
  }, []);

  // Opens by itself only when there is something to watch and room for it.
  const open = choice ?? (roomy && !!feed?.videos.length);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (open ? closer : opener).current?.focus();
  }, [open]);

  const toggle = (next: boolean) => {
    moveFocus.current = true;
    setChoice(next);
    if (!next) setPlaying(false);
  };

  const resize = (next: number) => setWidth(Math.round(Math.min(maxWidth(), Math.max(MIN_WIDTH, next))));
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };
  const startDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, width: Math.min(width, maxWidth()) };
    setDragging(true);
  };
  const moveDrag = (e: React.PointerEvent<HTMLElement>) => {
    const from = drag.current;
    if (!from) return;
    const edge = e.currentTarget.dataset.edge;
    const across = e.clientX - from.x;
    const up = ((from.y - e.clientY) * 16) / 9;
    resize(from.width + (edge === "right" ? across : edge === "top" ? up : Math.abs(across) > Math.abs(up) ? across : up));
  };

  if (!feed) return null;
  const { channelId, videos } = feed;
  const current = videos[selected];
  const embed = current
    ? `https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0`
    : feed.unavailable && channelId && `https://www.youtube-nocookie.com/embed/videoseries?list=${uploadsPlaylistId(channelId)}&autoplay=1&rel=0`;

  return (
    <aside aria-label="Latest videos" className="no-print fixed bottom-3 left-3 z-30" onKeyDown={(e) => e.key === "Escape" && open && toggle(false)}>
      {!open ? (
        <button ref={opener} type="button" aria-expanded="false" onClick={() => toggle(true)}
          className="on-dark flex min-h-12 items-center gap-2.5 border-2 border-gold bg-navy p-2 text-parchment shadow-lg sm:pr-4">
          <span className="flex size-8 items-center justify-center rounded-full bg-red text-white"><Play aria-hidden="true" size={14} fill="currentColor" /></span>
          <span className="t-kicker max-sm:sr-only">Watch</span>
        </button>
      ) : (
        <div style={{ width: `min(${width}px, calc(100vw - 1.5rem))` }}
          className={`on-dark relative flex max-h-[calc(100dvh-7rem)] flex-col border-2 border-gold bg-navy text-parchment shadow-2xl ${dragging ? "select-none [&_iframe]:pointer-events-none" : ""}`}>
          <div role="separator" aria-orientation="vertical" aria-label="Resize video player" tabIndex={0}
            aria-valuemin={MIN_WIDTH} aria-valuemax={720} aria-valuenow={width}
            onKeyDown={(e) => {
              const step = e.key === "ArrowRight" || e.key === "ArrowUp" ? 48 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -48 : 0;
              if (!step) return;
              e.preventDefault();
              resize(Math.min(width, maxWidth()) + step);
            }}
            data-edge="right" className={`absolute z-10 touch-none ${handles.right}`} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
            <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-12 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
          </div>
          <div aria-hidden="true" data-edge="top" className={`absolute z-10 touch-none ${handles.top}`} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} />
          <div aria-hidden="true" data-edge="corner" className={`absolute z-10 touch-none ${handles.corner}`} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
            <span className="absolute right-2.5 top-2.5 size-2.5 border-r-2 border-t-2 border-gold" />
          </div>
          <div className="flex items-center gap-3 py-2 pl-3 pr-1">
            <Logo variant="mark-dark" className="h-auto w-16 flex-none" />
            <h2 className="t-kicker flex-1 text-gold">Latest videos</h2>
            <button ref={closer} type="button" aria-expanded="true" onClick={() => toggle(false)} className="flex size-11 flex-none items-center justify-center">
              <ChevronDown aria-hidden="true" /><span className="sr-only">Collapse video player</span>
            </button>
          </div>
          <Stripes animate="none" className="h-3 flex-none" />
          <div className="overflow-y-auto">
            {!embed ? (
              <div className="flex aspect-video flex-col items-center justify-center gap-2 bg-ink p-4 text-center">
                <VideoOff aria-hidden="true" className="text-gold" />
                <p className="text-sm font-semibold">No videos published yet.</p>
              </div>
            ) : playing ? (
              <iframe className="block aspect-video w-full bg-ink" src={embed} title={current?.title ?? "Latest videos from our channel"}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="group relative block aspect-video w-full bg-ink">
                {current && <Image src={`https://i.ytimg.com/vi/${current.id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 48rem) 45rem, 100vw" className="object-cover" />}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-12 items-center justify-center rounded-full bg-red text-white transition-transform group-hover:scale-110"><Play aria-hidden="true" fill="currentColor" /></span>
                </span>
                <span className="sr-only">Play {current?.title ?? "latest videos"}</span>
              </button>
            )}
            {videos.length > 0 && (
              <ul>
                {videos.map((v, i) => (
                  <li key={v.id} className="border-t border-parchment/25">
                    <button type="button" aria-current={i === selected ? "true" : undefined} onClick={() => { setSelected(i); setPlaying(true); }}
                      className="line-clamp-2 min-h-11 w-full px-3 py-2 text-left text-sm leading-snug aria-[current=true]:font-bold aria-[current=true]:text-gold">
                      {v.title}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {channelId && (
              <a href={`https://www.youtube.com/channel/${channelId}`} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-1.5 border-t border-parchment/25 px-3 text-sm font-semibold underline">
                All videos on YouTube <ArrowUpRight aria-hidden="true" size={14} /><span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
