import type { Metadata } from "next";
import Link from "next/link";
import { BigList } from "@/components/big-list";
import { FactCards } from "@/components/fact-cards";
import { FactStage } from "@/components/fact-stage";
import { SourceLine } from "@/components/source-line";
import { facts } from "@/content/facts";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Did You Know?", "Facts that make the case. How many seats are there, and who can hold one?", "/did-you-know");

const actions = ["Check a figure before you repeat it.", "Read Articles 29 to 49 of the Constitution on the Legislature.", "Share one fact with its source, not without it."];

export default function DidYouKnow() {
  return (
    <>
      <FactStage facts={facts} />

      <section aria-labelledby="check-h" className="wrap section grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 md:grid-cols-2">
        <h2 id="check-h" className="t-display text-navy">A good argument starts with a number you can check.</h2>
        <div className="max-w-[38em] space-y-5">
          <p className="t-statement">Every figure we publish carries its source and year.</p>
          <p>If we cannot source it, we do not print it. If you find one that is wrong, tell us so we can correct it.</p>
        </div>
      </section>

      <section aria-label="Sourced figures" className="bg-white">
        <ul className="wrap section grid gap-x-10 gap-y-14 md:grid-cols-12">
          {facts.map((f, i) => (
            <li key={f.id} className={["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"][i]}>
              <p className={`t-number ${i % 3 ? "text-navy" : "text-red"}`}>{f.figure}</p>
              <p className="t-subhead mt-3 text-navy">{f.label}</p>
              <p>{f.detail}</p>
              <SourceLine source={f.source} locator={f.locator} className="mt-2 text-stone" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="swap-h" className="on-dark overflow-clip bg-red text-white">
        <div className="wrap section grid items-center gap-12 md:grid-cols-2">
          <FactCards facts={facts} />
          <div className="grid justify-items-start gap-6">
            <h2 id="swap-h" className="t-shout">Pass it on.</h2>
            <p className="t-lead">Drag the top card aside, or click it, to shuffle to the next fact. Each one names its source, so you can check it before you share it.</p>
            <Link href="/resources" className="btn btn-parchment">Explore the resources</Link>
          </div>
        </div>
      </section>

      <BigList id="actions-h" title="What you can do now" items={actions} tone="on-dark bg-navy text-parchment" action={{ href: "/get-involved", label: "Get Involved" }} />
    </>
  );
}
