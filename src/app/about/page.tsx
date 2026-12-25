import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { Logo } from "@/components/brand";
import { Stage } from "@/components/page-opening";
import { SectionNav } from "@/components/section-nav";
import { commitments, coreValues, positioningMore, statements, yollaiRole } from "@/content/identity";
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

// Posters pasted over one another on a dark wall.
const posters = [
  "bg-red text-white lg:col-start-1 lg:col-end-8 lg:-rotate-[1.2deg] lg:pb-24",
  "bg-navy text-parchment lg:col-start-6 lg:col-end-13 lg:rotate-[0.9deg] lg:-mt-12 lg:pb-24",
  "bg-green text-white lg:col-start-2 lg:col-end-9 lg:-rotate-[0.6deg] lg:-mt-10",
];
const places = ["md:col-start-1 md:col-end-7", "md:col-start-4 md:col-end-11", "md:col-start-7 md:col-end-13"];

export default function About() {
  return (
    <>
      <Stage tone="blue" form="word:2029" layout="wide" label="The year 2029 spelled out in seventy-three chairs, with a gold chair as the full stop." title="Who we are." lead={site.description}>
        <a href="#purpose" className="btn btn-parchment">Why</a>
      </Stage>
      <SectionNav items={sections} />

      <section id="purpose" aria-labelledby="purpose-h" className="wrap section grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 md:grid-cols-2">
        <h2 id="purpose-h" className="t-display text-navy">Ready before the day comes.</h2>
        <div className="max-w-[38em] space-y-5">
          <p className="t-statement">Legislative leadership is work: reading bills, weighing budgets, listening to a district and answering to it.</p>
          <p>Project 2029 exists to help young Liberians get ready for that work, and to make the case that they should be considered for it. We build civic knowledge, connect generations and speak to institutions about open, fair processes.</p>
          <p>We talk about policies and institutions, never about individual officials.</p>
          <p>{positioningMore}</p>
        </div>
      </section>

      <section id="mission" aria-labelledby="mission-h" className="overflow-clip bg-ink">
        <h2 id="mission-h" className="sr-only">Mission, vision and purpose</h2>
        <div className="wrap section grid lg:grid-cols-12">
          {statements.map(([term, text], i) => (
            <article key={term} className={`on-dark p-[clamp(1.6rem,3vw,3rem)] shadow-[0_0_0_6px_var(--color-parchment)] ${posters[i]}`}>
              <h3 className="font-shout text-[clamp(4rem,8vw,8rem)] uppercase leading-none">{term}</h3>
              <p className="t-lead mt-4">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="values" aria-labelledby="values-h" className="wrap section">
        <h2 id="values-h" className="t-display text-navy">Our core values</h2>
        <div className="mt-9">
          {coreValues.map(([name, text], i) => (
            <details key={name} name="values" open={i === 0} className="group border-t-4 border-navy py-3">
              <summary className="cursor-pointer py-2 font-shout text-[clamp(2.25rem,6.4vw,6.5rem)] uppercase leading-[0.98] text-navy transition-[translate] duration-200 hover:translate-x-3.5 hover:text-red group-open:translate-x-3.5 group-open:text-red">{name}</summary>
              <p className="t-statement max-w-[32em] pb-6 pl-3.5 pt-2">{text}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="handover" aria-labelledby="handover-h" className="bg-white">
        <div className="grid items-center gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 pb-[clamp(4.5rem,10vw,9.5rem)] lg:grid-cols-[1.15fr_1fr] lg:pr-[var(--x)] lg:pt-[clamp(4.5rem,10vw,9.5rem)]">
          <Art art={illustrations.handover} sizes="(min-width: 64rem) 52vw, 100vw" bleed />
          <div className="grid justify-items-start gap-7 max-lg:px-[var(--x)]">
            <h2 id="handover-h" className="t-display text-navy">Two hands, one baton</h2>
            <p className="t-statement">Our logo shows one generation handing leadership to the next. Nobody is pushed aside: the race is carried forward.</p>
            <div className="grid items-center gap-8 sm:grid-cols-[auto_1fr]">
              <Logo variant="stacked-light" className="h-auto w-40" />
              <ul className="space-y-3">
                {["The navy hand gives: the generation that has carried the work.", "The red hand receives: young Liberians ready to run.", "The gold baton and Lone Star are what is passed on: leadership and the country itself."].map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="yollai" aria-labelledby="yollai-h" className="on-dark bg-navy text-parchment">
        <div className="wrap section grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-8 md:grid-cols-2">
          <h2 id="yollai-h" className="t-display">Where we come from</h2>
          <div className="max-w-[38em] space-y-5">
            <p className="t-statement">{site.attribution}</p>
            <p>Project 2029 carries its own name and identity so that young people can recognise and join it.</p>
            {yollaiRole.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section id="everyone" aria-labelledby="everyone-h" className="wrap section">
        <h2 id="everyone-h" className="t-display text-navy">Every generation has a part.</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-12">
          {[
            ["Young Liberians", "Join, learn, register and show up. This is your run."],
            ["Older generation", "Give young leaders a chance. Share what you know and back young leadership in general, never particular candidates."],
            ["Legislators and institutions", "Make room, mentor and open your processes so people can follow them."],
          ].map(([who, what], i) => (
            <li key={who} className={`border-l-[0.75rem] border-gold pl-6 ${places[i]}`}>
              <h3 className="font-statement text-[clamp(1.5rem,2.4vw,2.25rem)] font-black leading-[1.15] text-navy">{who}</h3>
              <p className="mt-2.5">{what}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="non-partisan" aria-labelledby="np-h" className="on-dark bg-red text-white">
        <div className="wrap section grid gap-x-20 gap-y-12 lg:grid-cols-[1.2fr_1fr]">
          <h2 id="np-h" className="t-shout">No party. No candidate.</h2>
          <div>
            <p className="t-statement">{site.nonPartisan}</p>
            <ul className="mt-5 list-[square] space-y-3 pl-5">
              {["We never name, picture or caricature an official, candidate or party.", "We never publish a figure we cannot source.", "We never publish a person's photograph without recorded consent."].map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h3 className="font-statement text-[1.625rem] font-black">Our proposed public commitments</h3>
            <dl className="mt-5 gap-12 md:columns-3">
              {commitments.map(([name, text]) => (
                <div key={name} className="mb-5 break-inside-avoid"><dt className="t-subhead">{name}</dt><dd>{text}</dd></div>
              ))}
            </dl>
            <Link href="/pillars" className="btn btn-parchment mt-5">Explore our pillars</Link>
          </div>
        </div>
      </section>
    </>
  );
}
