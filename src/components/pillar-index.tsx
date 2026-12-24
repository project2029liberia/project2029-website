"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { illustrations } from "@/content/illustrations";
import { pillars, toneClass, type Pillar } from "@/content/pillars";
import { SeatField } from "./art";

/** On the index, pillar 01 uses the seat field so the hero's table is not repeated. */
function Panel({ pillar }: { pillar: Pillar }) {
  const art = pillar.art === "emptySeat" || pillar.art === "seats" || pillar.art === "figure" ? null : illustrations[pillar.art];
  return (
    <div className={`relative flex h-full flex-col justify-between overflow-hidden p-8 ${toneClass[pillar.tone]}`}>
      <p className="t-statement max-w-[22ch]">{pillar.question}</p>
      <div className="relative mt-6 flex min-h-0 flex-1 items-end justify-center">
        {pillar.art === "emptySeat" && <SeatField className="h-full w-full" />}
        {pillar.art === "figure" && (
          <p className="t-number self-center text-gold">73<span className="t-subhead block text-center text-parchment">House seats</span></p>
        )}
        {art && (
          <Image src={art.src} alt="" sizes="(min-width: 64rem) 40vw, 100vw"
            className={`h-full max-h-full w-full ${pillar.art === "raisedHands" ? "object-contain object-bottom brightness-0 invert" : "object-contain"}`} />
        )}
      </div>
      {art && <p className="t-caption mt-3 font-bold uppercase tracking-widest">Illustration</p>}
    </div>
  );
}

export function PillarIndex() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ol className="border-t-2 border-navy lg:col-span-7">
        {pillars.map((p, i) => (
          <li key={p.slug} className="border-b-2 border-navy">
            <Link href={`/pillars/${p.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              className="group relative grid grid-cols-[3.5rem_1fr_auto] items-center gap-x-4 py-5 sm:grid-cols-[6rem_1fr_auto] sm:py-6">
              <span className={`font-shout text-[2.75rem] leading-none transition-colors sm:text-[4.5rem] text-red ${active === i ? "" : "lg:text-stone/70"}`}>{p.number}</span>
              <span>
                <span className="block font-shout text-[1.75rem] uppercase leading-none text-navy sm:text-[2.75rem]">{p.title}</span>
                <span className="mt-1.5 block text-stone">{p.idea}</span>
              </span>
              <ArrowRight aria-hidden="true" className="text-red transition-transform duration-300 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5" />
              <span aria-hidden="true" className="absolute -bottom-0.5 left-0 h-1 w-full origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            </Link>
          </li>
        ))}
      </ol>
      <div className="hidden lg:col-span-5 lg:block" aria-hidden="true">
        <div className="sticky top-24 h-[min(40rem,calc(100dvh-8rem))]">
          <Panel key={active} pillar={pillars[active]!} />
        </div>
      </div>
    </div>
  );
}
