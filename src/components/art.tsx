import Image from "next/image";
import type { Illustration } from "@/content/illustrations";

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
export function Art({ art, sizes, priority, className = "", tone = "dark", bleed }: {
  art: Illustration; sizes: string; priority?: boolean; className?: string; tone?: "dark" | "light";
  /** The picture runs to the left edge of the screen, so only its caption keeps the margin. */
  bleed?: boolean;
}) {
  return (
    <figure className={className}>
      <div className="relative overflow-hidden">
        <Image src={art.src} alt={art.alt} sizes={sizes} quality={priority ? 75 : 85} priority={priority} fetchPriority={priority ? "high" : undefined} placeholder={priority ? "empty" : "blur"} className="h-auto w-full" />
        {art.id === "everyday-costs" && <FuelGauge />}
      </div>
      <figcaption className={`t-caption mt-2 ${bleed ? "pl-[var(--x)]" : ""} ${tone === "light" ? "text-current" : "text-stone"}`}><b>Illustration</b> {art.caption}</figcaption>
    </figure>
  );
}
