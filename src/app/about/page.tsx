import { ArrowRight, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { Logo, Marker, Star } from "@/components/brand";
import { Lines } from "@/components/page-opening";
import { SectionNav } from "@/components/section-nav";
import { commitments, coreValues, positioning, rallyingLine, statements, yollaiRole } from "@/content/identity";
import { illustrations } from "@/content/illustrations";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("About Project 2029", "Who we are, why we exist, how we relate to YOLLAI and why we stay non-partisan.", "/about");

const sections = [
  { id: "purpose", label: "Why" },
  { id: "mission", label: "Mission" },
  { id: "values", label: "Values" },
  { id: "handover", label: "The handover" },
  { id: "yollai", label: "YOLLAI" },
  { id: "everyone", label: "Who it is for" },
  { id: "non-partisan", label: "Non-partisan" },
];

export default function About() {
  return (
    <>
      <header className="grain">
        <div className="wrap pb-16 pt-14">
          <p className="t-kicker text-red">About Project 2029</p>
          <h1 className="t-shout mt-6 text-navy"><Lines lines={["Who", "we are."]} /></h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <p className="t-statement rise lg:col-span-8 lg:col-start-5" style={{ "--d": "0.25s" } as React.CSSProperties}>{site.description}</p>
            <p className="t-lead lg:col-span-8 lg:col-start-5">{positioning}</p>
          </div>
        </div>
      </header>
      <SectionNav items={sections} />

      <section id="purpose" aria-labelledby="purpose-h" className="wrap section grid gap-10 lg:grid-cols-12">
        <h2 id="purpose-h" data-reveal="up" className="t-display text-navy lg:col-span-6">Ready before the day <Marker>comes.</Marker></h2>
        <div data-reveal="up" className="space-y-5 lg:col-span-5 lg:col-start-8">
          <p className="t-lead">Legislative leadership is work: reading bills, weighing budgets, listening to a district and answering to it.</p>
          <p>Project 2029 exists to help young Liberians get ready for that work, and to make the case that they should be considered for it. We build civic knowledge, connect generations and speak to institutions about open, fair processes.</p>
          <p>We talk about policies and institutions, never about individual officials.</p>
        </div>
      </section>

      <section id="mission" aria-labelledby="mission-h" className="bg-parchment">
        <div className="wrap section">
          <h2 id="mission-h" data-reveal="up" className="t-title text-navy">Mission, vision and purpose</h2>
          <dl className="mt-12 grid gap-10 lg:grid-cols-3">
            {statements.map(([term, text]) => (
              <div key={term} data-reveal="up" className="border-t-4 border-navy pt-5">
                <dt className="t-kicker text-red">{term}</dt>
                <dd className="t-lead mt-4">{text}</dd>
              </div>
            ))}
          </dl>
          <p data-reveal="up" className="t-statement mt-14 text-navy">{rallyingLine}</p>
        </div>
      </section>

      <section id="values" aria-labelledby="values-h" className="bg-white">
        <div className="wrap section">
          <h2 id="values-h" data-reveal="up" className="t-title text-navy">Our core values</h2>
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map(([name, text]) => (
              <li key={name} data-reveal="up" className="border-t-2 border-navy pt-5">
                <h3 className="t-subhead flex items-center gap-3 text-navy"><Star className="size-5 flex-none text-red" />{name}</h3>
                <p className="mt-3">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="handover" aria-labelledby="handover-h" className="bg-white">
        <div className="wrap section grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 id="handover-h" data-reveal="up" className="t-title text-navy">Two hands, one baton</h2>
            <p data-reveal="up" className="t-lead mt-6">Our logo shows one generation handing leadership to the next. Nobody is pushed aside: the race is carried forward.</p>
            <ul className="mt-8 space-y-4">
              {["The navy hand gives: the generation that has carried the work.", "The red hand receives: young Liberians ready to run.", "The gold baton and Lone Star are what is passed on: leadership and the country itself."].map((t, i) => (
                <li key={t} data-reveal="up" style={{ "--d": `${i * 0.1}s` } as React.CSSProperties} className="flex gap-3"><Star className="mt-1 size-5 flex-none text-red" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center bg-parchment p-12 md:p-20">
            <Logo variant="stacked-light" className="h-auto w-64 max-w-full" />
          </div>
        </div>
        <div className="wrap pb-[clamp(4rem,9vw,8.5rem)]">
          <Art art={illustrations.handover} sizes="(min-width: 90rem) 82rem, 100vw" />
        </div>
      </section>

      <section id="yollai" aria-labelledby="yollai-h" className="on-dark bg-navy text-parchment">
        <div className="wrap section grid gap-10 lg:grid-cols-12">
          <h2 id="yollai-h" data-reveal="up" className="t-title lg:col-span-4">Where we come from</h2>
          <div className="lg:col-span-8">
            <p data-reveal="up" className="t-statement">{site.attribution}</p>
            <p data-reveal="up" className="mt-6 max-w-2xl">Project 2029 carries its own name and identity so that young people can recognise and join it.</p>
            {yollaiRole.map((p) => <p key={p} data-reveal="up" className="mt-4 max-w-2xl">{p}</p>)}
          </div>
        </div>
      </section>

      <section id="everyone" aria-labelledby="everyone-h" className="wrap section">
        <h2 id="everyone-h" data-reveal="up" className="t-display max-w-[12ch] text-navy">Every generation has a part.</h2>
        <ol className="mt-14">
          {[
            ["Young Liberians", "Join, learn, register and show up. This is your run."],
            ["Older generation", "Give young leaders a chance. Share what you know and back young leadership in general, never particular candidates."],
            ["Legislators and institutions", "Make room, mentor and open your processes so people can follow them."],
          ].map(([who, what], i) => (
            <li key={who} data-reveal="up" className="grid gap-4 border-t-2 border-navy py-10 md:grid-cols-12">
              <span className="font-shout text-6xl text-red md:col-span-2">0{i + 1}</span>
              <h3 className="t-statement text-navy md:col-span-4">{who}</h3>
              <p className="t-lead md:col-span-6">{what}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="non-partisan" aria-labelledby="np-h" className="on-dark bg-red text-white">
        <div className="wrap section grid gap-12 lg:grid-cols-2">
          <h2 id="np-h" data-reveal="up" className="t-display text-parchment">No party. No candidate.</h2>
          <div>
            <p className="t-statement">{site.nonPartisan}</p>
            <ul className="mt-8">
              {["We never name, picture or caricature an official, candidate or party.", "We never publish a figure we cannot source.", "We never publish a person's photograph without recorded consent."].map((t) => (
                <li key={t} className="flex gap-3 border-t border-white/40 py-4"><X aria-hidden="true" className="mt-0.5 flex-none" />{t}</li>
              ))}
            </ul>
            <h3 className="t-subhead mt-10">Our proposed public commitments</h3>
            <dl className="mt-4">
              {commitments.map(([name, text]) => (
                <div key={name} className="border-t border-white/40 py-3">
                  <dt className="inline font-bold">{name}: </dt>
                  <dd className="inline">{text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/pillars" className="btn btn-parchment mt-8">Explore our pillars <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
