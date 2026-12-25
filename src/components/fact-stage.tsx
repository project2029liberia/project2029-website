"use client";

import { useLayoutEffect, useState } from "react";
import type { Fact } from "@/content/facts";
import type { Form } from "@/lib/chairs";
import { Breadcrumbs, Stage } from "./page-opening";
import { SourceLine } from "./source-line";

/** Choose a figure, and the seventy-three chairs spell it out. */
export function FactStage({ facts }: { facts: Fact[] }) {
  const [active, setActive] = useState(0);
  const fact = facts[active]!;

  // Tell the chairs before the new picture is painted, so they walk to it.
  useLayoutEffect(() => { window.dispatchEvent(new Event("chairs:change")); }, [active]);

  return (
    <Stage tone="green" form={`word:${fact.figure}` as Form} label={`The number ${fact.figure} spelled out in seventy-three chairs, with a gold chair as the full stop.`}
      title="Did You Know?" lead="Facts that make the case."
      before={<Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Did You Know?" }]} />}>
      <div aria-live="polite" className="min-h-[7.5rem]">
        <p className="t-lead"><b className="font-black">{fact.figure}</b> {fact.label}. {fact.detail}</p>
        <SourceLine source={fact.source} locator={fact.locator} className="mt-2" />
      </div>
      <div role="group" aria-label="Choose a figure" className="flex flex-wrap gap-2 md:gap-3">
        {facts.map((f, i) => (
          <button key={f.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
            className="min-h-14 min-w-[3.75rem] md:min-w-[4.5rem] cursor-pointer border-[3px] border-current font-shout text-[1.6rem] hover:border-gold aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink">
            {f.figure}<span className="sr-only">: {f.label}</span>
          </button>
        ))}
      </div>
    </Stage>
  );
}
