"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Fact } from "@/content/facts";
import { Logo, Stripes } from "./brand";
import { SourceLine } from "./source-line";

// Approved brand pairs only.
const tones = ["bg-navy text-parchment", "bg-red text-white", "bg-blue text-white", "bg-gold text-ink"];
// Where each card rests in the pile, from the top card down.
const pile = [
  "translate(0px, 0px) rotate(0deg)",
  "translate(16px, 10px) rotate(4deg)",
  "translate(-14px, 18px) rotate(-5deg)",
  "translate(10px, 26px) rotate(8deg)",
];

/** "Did you know?" shuffle deck: drag or click the top card to send it to the back. */
export function FactCards({ facts }: { facts: Fact[] }) {
  const [top, setTop] = useState(0);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const start = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const step = (by: number) => setTop((i) => (i + by + facts.length) % facts.length);
  const release = () => {
    start.current = null;
    setDrag(null);
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Did you know? cards" className="mx-auto w-full max-w-xs lg:mx-0"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
      {/* Padding leaves room for the cards fanned out behind. */}
      <ul className="grid px-5 pb-10 pt-3" aria-live="polite">
        {facts.map((f, i) => {
          const depth = (i - top + facts.length) % facts.length;
          const isTop = depth === 0;
          return (
            <li key={f.id} aria-hidden={isTop ? undefined : true} inert={!isTop}
              className={`col-start-1 row-start-1 flex select-none flex-col border-4 border-parchment shadow-xl ${tones[i % tones.length]} ${isTop ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""} ${isTop && drag ? "" : "motion-safe:transition-transform motion-safe:duration-300"}`}
              style={{
                zIndex: facts.length - depth,
                transform: isTop && drag ? `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x / 20}deg)` : pile[Math.min(depth, pile.length - 1)],
              }}
              onPointerDown={(e) => {
                if (e.button !== 0 || (e.target as Element).closest("a")) return;
                start.current = { x: e.clientX, y: e.clientY, moved: false };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                const s = start.current;
                if (!s) return;
                const x = e.clientX - s.x;
                const y = e.clientY - s.y;
                if (Math.hypot(x, y) > 6) s.moved = true;
                if (s.moved) setDrag({ x, y });
              }}
              onPointerUp={(e) => {
                const s = start.current;
                if (!s) return;
                // A click or a decent drag sends the card back; a small drag snaps home.
                if (!s.moved || Math.hypot(e.clientX - s.x, e.clientY - s.y) > 80) step(1);
                release();
              }}
              onPointerCancel={release}>
              <div className="on-dark flex items-center justify-between gap-3 bg-navy px-4 py-3 text-parchment">
                <p className="t-kicker text-gold">Did you know?</p>
                <Logo variant="mark-dark" className="pointer-events-none h-auto w-14 flex-none" />
              </div>
              <Stripes animate="none" className="h-3" />
              <div className={`flex flex-1 flex-col p-5 ${i % tones.length === 3 ? "" : "on-dark"}`}>
                <p className="font-shout text-8xl leading-none">{f.figure}</p>
                <p className="t-subhead mt-3">{f.label}</p>
                <p className="mb-5 mt-2">{f.detail}</p>
                <SourceLine source={f.source} locator={f.locator} className="mt-auto" />
              </div>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between gap-4 px-5 text-navy">
        <button type="button" onClick={() => step(-1)} className="flex size-12 items-center justify-center border-2 border-navy hover:bg-navy hover:text-parchment">
          <ArrowLeft aria-hidden="true" /><span className="sr-only">Previous fact</span>
        </button>
        <p className="t-kicker">{top + 1} of {facts.length}</p>
        <button type="button" onClick={() => step(1)} className="flex size-12 items-center justify-center border-2 border-navy hover:bg-navy hover:text-parchment">
          <ArrowRight aria-hidden="true" /><span className="sr-only">Next fact</span>
        </button>
      </div>
    </div>
  );
}
