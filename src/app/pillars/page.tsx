import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FuelGauge, SeatSpotlight } from "@/components/art";
import { Lines } from "@/components/page-opening";
import { illustrations } from "@/content/illustrations";
import { pillars, type Pillar, toneClass } from "@/content/pillars";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Our Pillars", "The five strategic pillars of Project 2029: Identify, Vet, Prepare, Elect and Account.", "/pillars");

/** Each row has its own proportion so the page reads as chapters, not a card grid. */
const spans = ["lg:col-span-12", "lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5"];

function Visual({ p, wide }: { p: Pillar; wide: boolean }) {
  const art = illustrations[p.art];
  return (
    <figure>
      <div className="relative">
        <Image src={art.src} alt={art.alt} sizes={wide ? "(min-width: 64rem) 50vw, 100vw" : "(min-width: 64rem) 30vw, 100vw"}
          className={`mx-auto h-auto w-full ${wide ? "" : "max-h-80 object-contain"} ${p.art === "raisedHands" ? "brightness-0 invert" : ""}`} />
        {p.art === "emptySeat" && <SeatSpotlight />}
        {p.art === "everydayCosts" && <FuelGauge />}
      </div>
      <figcaption className="t-caption mt-2 font-bold uppercase tracking-widest">Illustration</figcaption>
    </figure>
  );
}

export default function Pillars() {
  return (
    <>
      <header className="grain">
        <div className="wrap grid items-end gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="t-kicker text-red">Our Pillars</p>
            <h1 className="t-display mt-5 text-navy"><Lines lines={["Five pillars.", "One pipeline."]} /></h1>
          </div>
          <p className="t-lead rise lg:col-span-4" style={{ "--d": "0.25s" } as React.CSSProperties}>Identify. Vet. Prepare. Elect. Account. This is how the movement does its work.</p>
        </div>
      </header>

      <ol className="grid lg:grid-cols-12">
        {pillars.map((p, i) => {
          const wide = i === 0;
          return (
            <li key={p.slug} className={`${spans[i]} ${toneClass[p.tone]} ${p.tone === "parchment" ? "grain" : ""}`}>
              <Link href={`/pillars/${p.slug}`} className={`group grid h-full gap-10 p-[clamp(1.75rem,4vw,4rem)] ${wide ? "lg:grid-cols-2 lg:items-center" : "content-between"}`}>
                <div>
                  <span data-reveal="up" className="t-number block opacity-90">{p.number}</span>
                  <h2 className="t-title mt-4">{p.title}</h2>
                  <p className="t-lead mt-4 max-w-md">{p.idea}</p>
                  <span className="link-arrow mt-6">Open pillar <ArrowRight aria-hidden="true" size={18} /></span>
                </div>
                <div className="flex justify-center"><div className="w-full"><Visual p={p} wide={wide} /></div></div>
              </Link>
            </li>
          );
        })}
      </ol>

      <p className="wrap py-12"><Link href="/did-you-know" className="link-arrow text-navy">Did you know? Facts that make the case <ArrowRight aria-hidden="true" size={16} /></Link></p>
    </>
  );
}
