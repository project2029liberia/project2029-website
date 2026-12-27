import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Illustration } from "@/content/illustrations";
import { toneClass } from "@/content/pillars";
import { FuelGauge } from "./art";
import { Lines } from "./page-opening";

/** One chapter as a full poster in its own colour. The first (index 0) carries the page's h1. */
export function Scene({ index, tone, kicker, art, lines, children }: {
  index: number; tone: keyof typeof toneClass; kicker: string; art: Illustration; lines: string[]; children: ReactNode;
}) {
  const lead = index === 0;
  const id = `story-${index}`;
  const heading = "mt-5 font-shout text-[length:var(--story-title)] uppercase leading-[0.92]";
  return (
    <article aria-labelledby={id} data-n={index + 1} className={`story-scene ${toneClass[tone]}`}>
      <div className="wrap story-grid">
        <div className="story-words">
          <p className="t-kicker tone-accent">{kicker}</p>
          {lead
            ? <h1 id={id} className={heading}><Lines lines={lines} /></h1>
            : <h2 id={id} className={heading}>{lines.map((l) => <span key={l} className="block">{l}</span>)}</h2>}
          {children}
        </div>
        <figure className="story-art">
          <div className="story-picture pasted relative" style={{ "--ratio": art.src.width / art.src.height } as CSSProperties}>
            <Image src={art.src} alt={art.alt} fill sizes="(min-width: 64rem) 40vw, 80vw" priority={lead} className="object-contain" />
            {art.id === "everyday-costs" && <FuelGauge />}
          </div>
          <figcaption className="t-caption mt-8 font-bold uppercase tracking-widest">Illustration</figcaption>
        </figure>
      </div>
    </article>
  );
}
