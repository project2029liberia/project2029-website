import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Illustration } from "@/content/illustrations";
import { FuelGauge } from "./art";
import { Lines } from "./page-opening";

/** One chapter: its words, and the picture that holds beside them. The first (index 0) carries the page's h1. */
export function Scene({ index, kicker, art, lines, children }: {
  index: number; kicker: string; art: Illustration; lines: string[]; children: ReactNode;
}) {
  const lead = index === 0;
  const id = `story-${index}`;
  const heading = "mt-4 font-shout text-[length:var(--story-title)] uppercase leading-[0.95] text-navy";
  return (
    <article aria-labelledby={id} className="story-scene">
      <figure className="story-art" data-art>
        <div className="story-frame">
          <div className="story-picture relative" style={{ "--ratio": art.src.width / art.src.height } as CSSProperties}>
            <Image src={art.src} alt={art.alt} fill sizes="(min-width: 64rem) 55vw, 92vw" priority={lead} className="object-contain" />
            {art.id === "everyday-costs" && <FuelGauge />}
            <figcaption className="t-caption absolute inset-x-0 top-full pt-1.5 font-bold uppercase tracking-widest text-stone">Illustration</figcaption>
          </div>
        </div>
      </figure>
      <div className="story-words" data-words style={{ "--row": index + 1 } as CSSProperties}>
        <p className="t-kicker text-red">{kicker}</p>
        {lead
          ? <h1 id={id} className={heading}><Lines lines={lines} /></h1>
          : <h2 id={id} className={heading}>{lines.map((l) => <span key={l} className="block">{l}</span>)}</h2>}
        {children}
      </div>
    </article>
  );
}
