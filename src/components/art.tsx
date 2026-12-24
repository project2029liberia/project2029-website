import Image from "next/image";
import type { Illustration } from "@/content/illustrations";

/** Every illustrated scene is captioned "Illustration", per the brand guardrails. */
export function Art({ art, sizes, priority, className = "", imgClassName = "", caption = true, tone = "dark" }: {
  art: Illustration; sizes: string; priority?: boolean; className?: string; imgClassName?: string; caption?: boolean; tone?: "dark" | "light";
}) {
  return (
    <figure className={className}>
      <div data-reveal={priority ? undefined : "clip"} className="overflow-hidden">
        <Image src={art.src} alt={art.alt} sizes={sizes} quality={priority ? 75 : 85} priority={priority} fetchPriority={priority ? "high" : undefined} placeholder={priority ? "empty" : "blur"} className={`h-auto w-full ${imgClassName}`} />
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

/** 73 House seats, one lit. Figure sourced in content/facts.ts. */
export function SeatField({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label="Seventy-three seats, one of them highlighted in gold." className={className}>
      {Array.from({ length: 73 }, (_, i) => {
        const x = (i % 11) * 40 + 6 + (i >= 66 ? 80 : 0);
        const y = Math.floor(i / 11) * 45 + 6;
        const lit = i === 38;
        return (
          <g key={i} transform={`translate(${x} ${y})`} fill={lit ? "#f4b223" : "currentColor"} opacity={lit ? 1 : 0.38}>
            <rect x="3" width="22" height="8" rx="4" />
            <rect y="11" width="28" height="22" rx="6" />
          </g>
        );
      })}
    </svg>
  );
}
