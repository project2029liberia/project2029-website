import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SeatField } from "@/components/art";
import { Lines } from "@/components/page-opening";
import { strategicPillars } from "@/content/identity";
import { illustrations } from "@/content/illustrations";
import { pillars, type Pillar, toneClass } from "@/content/pillars";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Our Pillars", "The seven ideas behind Project 2029: from a seat at the table to joining, registering and showing up.", "/pillars");

/** Each row has its own proportion so the page reads as chapters, not a card grid. */
const spans = ["lg:col-span-12", "lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

function Visual({ p, wide }: { p: Pillar; wide: boolean }) {
  if (p.art === "figure") return <p aria-hidden="true" className="t-number self-end text-gold">73</p>;
  if (p.art === "seats") return <SeatField className="w-full" />;
  const art = illustrations[p.art];
  return (
    <figure>
      <Image src={art.src} alt={art.alt} sizes={wide ? "(min-width: 64rem) 50vw, 100vw" : "(min-width: 64rem) 30vw, 100vw"}
        className={`mx-auto h-auto w-full ${wide ? "" : "max-h-80 object-contain"} ${p.art === "raisedHands" ? "brightness-0 invert" : ""}`} />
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
            <h1 className="t-display mt-5 text-navy"><Lines lines={["Seven ideas.", "One pipeline."]} /></h1>
          </div>
          <p className="t-lead rise lg:col-span-4" style={{ "--d": "0.25s" } as React.CSSProperties}>From noticing who is missing to showing up yourself. Read them in order or start with the one that stings.</p>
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

      <section aria-labelledby="strategy-h" className="bg-white">
        <div className="wrap section">
          <p className="t-kicker text-red">Strategic pillars</p>
          <h2 id="strategy-h" data-reveal="up" className="t-title mt-4 text-navy">Identify. Vet. Prepare. Elect. Account.</h2>
          <p data-reveal="up" className="t-lead mt-5 max-w-2xl">How the movement does its work.</p>
          <ol className="mt-12">
            {strategicPillars.map((s, i) => (
              <li key={s.name} data-reveal="up" className="grid gap-4 border-t-2 border-navy py-10 lg:grid-cols-12">
                <span aria-hidden="true" className="font-shout text-6xl text-red lg:col-span-1">0{i + 1}</span>
                <div className="lg:col-span-4">
                  <h3 className="t-title text-navy">{s.name}</h3>
                  <p className="t-subhead mt-3 text-navy">{s.aim}</p>
                </div>
                <div className="space-y-4 lg:col-span-6 lg:col-start-7">
                  <p className="t-lead">{s.detail}</p>
                  <p><span className="font-bold">Key activities: </span>{s.activities}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
