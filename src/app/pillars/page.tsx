import type { Metadata } from "next";
import Link from "next/link";
import { Stripes } from "@/components/brand";
import { ChairImage } from "@/components/chairs";
import { Stage } from "@/components/page-opening";
import { chairsFor, pillars, toneClass } from "@/content/pillars";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Our Pillars", "The five strategic pillars of Project 2029: Identify, Vet, Prepare, Elect and Account.", "/pillars");

export default function Pillars() {
  return (
    <>
      <Stage tone="navy" form="stairs" label="Seventy-three chairs stacked as five steps, rising to one gold chair at the top."
        title="Five pillars. One pipeline." lead="Identify. Vet. Prepare. Elect. Account. This is how the movement does its work." />

      <Stripes className="h-11" />
      <ol>
        {pillars.map((p, i) => (
          <li key={p.slug} className={toneClass[p.tone]}>
            <Link href={`/pillars/${p.slug}`} className="group wrap grid items-center gap-x-10 gap-y-6 py-10 md:min-h-[29rem] md:grid-cols-[1.1fr_1fr]">
              <div className={`grid justify-items-start gap-4 ${i % 2 ? "md:order-2" : ""}`}>
                <h2 className="font-shout text-[clamp(4rem,10vw,10.6rem)] uppercase leading-[0.98]">{i + 1} {p.title}</h2>
                <p className="t-statement">{p.idea}</p>
                <span className="link-arrow group-hover:decoration-gold">Open pillar</span>
              </div>
              <div className="flex h-72 flex-col items-center md:h-[25rem]">
                <div className="min-h-0 flex-1"><ChairImage form={chairsFor(p).form} tone={p.tone} className="h-full w-auto" /></div>
                <p className="t-caption mt-1">Illustration</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <p className="wrap py-14"><Link href="/did-you-know" className="btn btn-red">Did you know? Facts that make the case</Link></p>
    </>
  );
}
