import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SeatField } from "@/components/art";
import { FactCards } from "@/components/fact-cards";
import { Breadcrumbs, Lines } from "@/components/page-opening";
import { SourceLine } from "@/components/source-line";
import { facts } from "@/content/facts";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Did You Know?", "Facts that make the case. How many seats are there, and who can hold one?", "/did-you-know");

const actions = ["Check a figure before you repeat it.", "Read Articles 29 to 49 of the Constitution on the Legislature.", "Share one fact with its source, not without it."];

export default function DidYouKnow() {
  return (
    <>
      <header className="on-dark bg-navy text-parchment">
        <div className="wrap py-10">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Did You Know?" }]} />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="t-display"><Lines lines={["Did You Know?"]} /></h1>
              <p className="t-statement rise mt-6" style={{ "--d": "0.2s" } as React.CSSProperties}>Facts that make the case.</p>
            </div>
            <div className="lg:col-span-6"><SeatField className="w-full" /></div>
          </div>
        </div>
      </header>

      <div className="wrap section grid gap-14 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <p data-reveal="up" className="t-statement text-navy">A good argument starts with a number you can check. Every figure we publish carries its source and year.</p>
          <p data-reveal="up" className="t-lead">If we cannot source it, we do not print it. If you find one that is wrong, tell us so we can correct it.</p>
        </div>
        <section aria-labelledby="actions-h" className="self-start border-t-8 border-red bg-white p-8 lg:col-span-4 lg:col-start-9">
          <h2 id="actions-h" className="t-subhead text-navy">What you can do now</h2>
          <ul className="mt-5 space-y-4">
            {actions.map((a) => <li key={a} className="flex gap-3"><Check aria-hidden="true" className="mt-1 flex-none text-red" size={20} />{a}</li>)}
          </ul>
          <Link href="/get-involved" className="btn btn-red mt-7 w-full">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
        </section>
      </div>

      <section aria-label="Sourced figures" className="bg-white">
        <ul className="wrap section grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.id} className="border-t-4 border-navy pt-4">
              <p className="font-shout text-8xl leading-none text-red">{f.figure}</p>
              <p className="t-subhead mt-3 text-navy">{f.label}</p>
              <SourceLine source={f.source} locator={f.locator} className="mt-3 text-stone" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="swap-h" className="grain">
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
