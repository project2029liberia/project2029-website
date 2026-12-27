import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Illustration } from "@/content/illustrations";
import { FuelGauge } from "./art";
import { Lines } from "./page-opening";

/** One chapter. The first one (index 0) carries the page's h1. */
export function Scene({ index, kicker, art, className, lines, imgClassName = "", children }: {
  index: number; kicker: string; art: Illustration; className: string; lines: string[]; imgClassName?: string; children: ReactNode;
}) {
  const lead = index === 0;
  const id = `story-${index}`;
  const heading = "font-shout text-[length:var(--story-title)] uppercase leading-[0.95]";
  return (
    <article aria-labelledby={id} data-scene className={`story-scene ${className}`} style={{ zIndex: index }}>
      <div className={`wrap story-grid ${index % 2 ? "story-flip" : ""}`}>
        <div className="story-words">
          <p className="t-kicker">{kicker}</p>
          {lead
            ? <h1 id={id} className={`mt-4 ${heading}`}><Lines lines={lines} /></h1>
            : <h2 id={id} className={`mt-4 ${heading}`}>{lines.map((l) => <span key={l} className="block">{l}</span>)}</h2>}
          {children}
        </div>
        <figure className="story-art">
          <div className="story-frame">
            <div className="story-picture relative" style={{ "--ratio": art.src.width / art.src.height } as CSSProperties}>
              <Image src={art.src} alt={art.alt} fill sizes="(min-width: 64rem) 45vw, 92vw" priority={lead} className={`object-contain ${imgClassName}`} />
              {art.id === "everyday-costs" && <FuelGauge />}
              <figcaption className="t-caption absolute inset-x-0 top-full pt-1 text-center font-bold uppercase tracking-widest">Illustration</figcaption>
            </div>
          </div>
        </figure>
      </div>
    </article>
  );
}
