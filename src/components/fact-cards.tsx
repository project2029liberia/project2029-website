"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Fact } from "@/content/facts";
import { Logo, Stripes } from "./brand";
import { SourceLine } from "./source-line";

// Approved brand pairs only.
const tones = ["bg-navy text-parchment", "bg-red text-white", "bg-blue text-white", "bg-gold text-ink"];

/** "Did you know?" deck: one sourced figure at a time, swapped by button, arrow key or swipe. */
export function FactCards({ facts }: { facts: Fact[] }) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const step = (by: number) => setIndex((i) => (i + by + facts.length) % facts.length);

  return (
    <div role="group" aria-roledescription="carousel" aria-labelledby="fact-cards-h" className="mx-auto max-w-2xl"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
      {/* The two offset blocks behind make it read as a deck. */}
      <div className="relative mb-4 mr-4 touch-pan-y"
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerCancel={() => { startX.current = null; }}
        onPointerUp={(e) => {
          const moved = startX.current === null ? 0 : e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
        }}>
        <span aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-gold" />
        <span aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 bg-red" />
        <div className="relative border-4 border-navy bg-parchment">
          <div className="flex items-center justify-between gap-4 bg-navy px-5 py-4 text-parchment">
            <h2 id="fact-cards-h" className="t-subhead text-gold">Did you know?</h2>
            <Logo variant="mark-dark" className="h-auto w-20 flex-none" />
          </div>
          <Stripes animate="none" className="h-4" />
          {/* All cards share one cell, so the deck keeps the height of the tallest. */}
          <ul className="grid" aria-live="polite">
            {facts.map((f, i) => (
              <li key={f.id} className={`on-dark col-start-1 row-start-1 flex flex-col p-6 sm:p-10 ${tones[i % tones.length]} ${i === index ? "fact-in" : "invisible"}`}>
                <p className="font-shout text-[clamp(7rem,28vw,12rem)] leading-none">{f.figure}</p>
                <p className="t-statement mt-4">{f.label}</p>
                <p className="t-lead mt-3 mb-6">{f.detail}</p>
                <SourceLine source={f.source} locator={f.locator} className="mt-auto" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 text-navy">
        <button type="button" onClick={() => step(-1)} className="flex size-12 items-center justify-center border-2 border-navy hover:bg-navy hover:text-parchment">
          <ArrowLeft aria-hidden="true" /><span className="sr-only">Previous fact</span>
        </button>
        <p className="t-kicker">{index + 1} of {facts.length}</p>
        <button type="button" onClick={() => step(1)} className="btn btn-red">Next fact <ArrowRight aria-hidden="true" size={16} /></button>
      </div>
    </div>
  );
}
