"use client";

import { useRef, useState } from "react";
import { billStages } from "@/content/resources";

export function BillStepper() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent) {
    const last = billStages.length - 1;
    const next = e.key === "ArrowRight" ? (active === last ? 0 : active + 1) : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Stages of a bill" className="grid grid-cols-2 gap-1 md:grid-cols-4" onKeyDown={onKey}>
        {billStages.map((s, i) => (
          <button key={s.title} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`stage-tab-${i}`} aria-controls="stage-panel"
            aria-selected={active === i} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)}
            className="border-t-8 border-navy/20 px-1 py-4 text-left transition-colors aria-selected:border-red">
            <span className="block font-shout text-4xl text-red">{i + 1}</span>
            <span className="t-subhead text-navy">{s.title}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="stage-panel" aria-labelledby={`stage-tab-${active}`} tabIndex={0} className="mt-4 grid gap-6 bg-navy p-8 text-parchment md:grid-cols-[2fr_1fr] md:p-10">
        <div>
          <p className="t-statement">{billStages[active]!.body}</p>
          <p className="t-caption mt-4">Constitution of Liberia, 1986 · {billStages[active]!.cite}</p>
        </div>
        <div className="border-t-2 border-gold pt-4 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
          <h3 className="t-kicker text-gold">Your move</h3>
          <p className="mt-2 font-semibold">{billStages[active]!.ask}</p>
        </div>
      </div>
    </div>
  );
}
