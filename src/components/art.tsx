import Image from "next/image";
import type { Illustration } from "@/content/illustrations";

/**
 * Spotlight on the empty chair in the council-table artwork: the room dims, the seat stays lit.
 * Its parent must be positioned and exactly the artwork's shape.
 */
export function SeatSpotlight() {
  return (
    <>
      <span aria-hidden="true" className="seat-spotlight absolute inset-0" />
      <span aria-hidden="true" className="absolute left-[18.2%] top-[50.4%] -ml-[6%] -mt-[6%] aspect-square w-[12%]">
        <span className="seat-pulse absolute inset-0 rounded-full border-4 border-gold" />
        <span className="seat-ring absolute inset-0 rounded-full border-[5px] border-gold" />
        <span className="seat-tag t-kicker absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap bg-gold px-3 py-2 text-ink after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-x-8 after:border-t-8 after:border-x-transparent after:border-t-gold">
          Your seat?
        </span>
      </span>
    </>
  );
}

/**
 * The fuel pump's gauge in the everyday-costs artwork, redrawn so its needle can
 * sweep from green to red. Coordinates are the artwork's own pixels, and "meet"
 * keeps them aligned when the picture is letterboxed by object-contain.
 */
export function FuelGauge() {
  return (
    <svg aria-hidden="true" data-reveal="gauge" viewBox="0 0 565 818" preserveAspectRatio="xMidYMid meet" className="pointer-events-none absolute inset-0 size-full">
      <rect x="229.5" y="78.5" width="93" height="56" fill="#f1e8d5" />
      <g fill="none" strokeWidth="8">
        <path d="M242.5 110A38 38 0 0 1 273.5 90" stroke="#1c6e40" />
        <path d="M277.7 90A38 38 0 0 1 309 110.6" stroke="#bf1230" />
      </g>
      <path className="gauge-needle" d="M273.3 128L274.6 99h2L278 128z" fill="#2449a8" />
      <path d="M264 130c0-7 5-11 11.6-11s11.6 4 11.6 11z" fill="#2449a8" />
    </svg>
  );
}

/** Every illustrated scene is captioned "Illustration", per the brand guardrails. */
export function Art({ art, sizes, priority, className = "", imgClassName = "", caption = true, tone = "dark" }: {
  art: Illustration; sizes: string; priority?: boolean; className?: string; imgClassName?: string; caption?: boolean; tone?: "dark" | "light";
}) {
  return (
    <figure className={className}>
      <div data-reveal={priority ? undefined : "clip"} className="relative overflow-hidden">
        <Image src={art.src} alt={art.alt} sizes={sizes} quality={priority ? 75 : 85} priority={priority} fetchPriority={priority ? "high" : undefined} placeholder={priority ? "empty" : "blur"} className={`h-auto w-full ${imgClassName}`} />
        {art.id === "empty-seat" && <SeatSpotlight />}
        {art.id === "everyday-costs" && <FuelGauge />}
      </div>
      {caption && (
        <figcaption className={`t-caption mt-2 flex flex-wrap justify-between gap-x-4 ${tone === "light" ? "text-parchment" : "text-stone"}`}>
          <span className="font-bold uppercase tracking-widest">Illustration</span>
          <span>{art.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
