import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FactCards } from "@/components/fact-cards";
import { toneClass } from "@/content/pillars";
import { PageHead } from "@/components/page-opening";
import { SourceLine } from "@/components/source-line";
import { facts } from "@/content/facts";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Did You Know?", "Facts that make the case, each with its source and year.", "/did-you-know");

const actions = ["Check a figure before you repeat it.", "Read Articles 29 to 49 of the Constitution on the Legislature.", "Share one fact with its source, not without it."];

export default function DidYouKnow() {
  return (
    <>
      <PageHead tone="navy" crumbs={[{ href: "/", label: "Home" }, { label: "Did You Know?" }]} title={["Did You Know?"]} lead="Facts that make the case." />

      <section aria-label="Sourced figures">
        <ul className="grid md:grid-cols-2">
          {facts.map((f, i) => (
            <li key={f.id} className={`${toneClass[(["red", "gold", "green", "blue"] as const)[i % 4]!]} flex flex-col items-start gap-3 p-[clamp(1.5rem,5vw,5rem)]`}>
              <p className="font-shout text-[clamp(9rem,24vw,22rem)] leading-[0.85] tabular-nums">{f.figure}</p>
              <p className="t-statement">{f.label}</p>
              <SourceLine source={f.source} locator={f.locator} />
            </li>
          ))}
        </ul>
      </section>

      <div className="wrap section grid gap-14 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <p data-reveal="up" className="t-statement text-navy">A good argument starts with a number you can check. Every figure we publish carries its source and year.</p>
          <p data-reveal="up" className="t-lead">If we cannot source it, we do not print it. If you find one that is wrong, tell us so we can correct it.</p>
        </div>
        <section aria-labelledby="actions-h" className="self-start border-t-4 border-red pt-6 lg:col-span-4 lg:col-start-9">
          <h2 id="actions-h" className="t-subhead text-navy">What you can do now</h2>
          <ul className="mt-5 space-y-4">
            {actions.map((a) => <li key={a} className="flex gap-3"><Check aria-hidden="true" className="mt-1 flex-none text-red" size={20} />{a}</li>)}
          </ul>
          <Link href="/get-involved" className="btn btn-red mt-7 w-full">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
        </section>
      </div>

      <section aria-labelledby="swap-h" className="border-t border-navy">
        <div className="wrap section grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <FactCards facts={facts} />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="swap-h" className="t-title text-navy">Pass it on.</h2>
            <p className="t-lead mt-5">Drag the top card aside, or click it, to shuffle to the next fact. Each one names its source, so you can check it before you share it.</p>
            <Link href="/resources" className="link-arrow mt-6 text-navy">Explore the resources <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
