import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Art } from "@/components/art";
import { ChairStage } from "@/components/chairs";
import { FactCards } from "@/components/fact-cards";
import { fieldClass, Stage } from "@/components/page-opening";
import { SourceLine } from "@/components/source-line";
import { StoryCard } from "@/components/story-grid";
import { facts } from "@/content/facts";
import { illustrations } from "@/content/illustrations";
import { chairsFor, pillars } from "@/content/pillars";
import { site } from "@/content/site";
import { visibleStories } from "@/content/stories";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = { ...pageMeta("Who gets a seat?", site.description, "/"), title: { absolute: "Project 2029 · Who gets a seat?" } };

const signs = [
  { thing: "Fuel", text: "The Legislature has power to levy taxes, duties and other revenues.", locator: "Article 34(d)", look: "bg-navy text-parchment on-dark -rotate-[0.8deg] md:mr-[7%]" },
  { thing: "Rice", text: "Financial bills, including duties on imports, must begin in the House of Representatives.", locator: "Article 34(d)(i)", look: "bg-parchment text-navy rotate-[0.6deg] md:ml-[7%]" },
  { thing: "School fees", text: "The Republic is to provide equal access to education, to the extent of available resources.", locator: "Article 6", look: "bg-green text-white on-dark -rotate-[0.4deg] md:mr-[3%]" },
];

/** The question, then the five pillars. The same chairs walk from one to the next. */
function Opening() {
  return (
    <div>
      <div data-step className="home-opening">
        <Stage tone="red" form="word:SEAT?" layout="wide" seatTag="left" label="The word “seat?” spelled out in seventy-three chairs. The dot of the question mark is a gold chair, marked: Your seat?"
          before={<p className="t-kicker">Liberia. Youth-led. Non-partisan.</p>}
          title={<>Who gets a<span className="sr-only left-0"> seat?</span></>} lead={site.description}>
          <a href="#pillars" className="btn btn-navy">Explore the Project</a>
          <Link href="/get-involved" className="btn">Get Involved</Link>
        </Stage>
      </div>
      {pillars.map((p, i) => {
        const chairs = chairsFor(p);
        return (
          <section key={p.slug} data-step id={i === 0 ? "pillars" : undefined} aria-labelledby={`${p.slug}-h`} className={`stage stage-side !max-h-none ${fieldClass[p.tone]}`}>
            <div className="stage-text">
              <p className="t-kicker">{i === 0 ? "Five pillars. One seat." : `${i + 1} of 5`}</p>
              <h2 id={`${p.slug}-h`} className="font-shout text-[clamp(4.5rem,min(13vw,24svh),13.5rem)] uppercase leading-[0.98]">{p.title}</h2>
              <p className="t-lead">{p.idea}</p>
              <Link href={`/pillars/${p.slug}`} className="link-arrow">Open pillar<span className="sr-only">: {p.title}</span></Link>
            </div>
            <div className="slot"><ChairStage inline form={chairs.form} tone={p.tone} label={chairs.label} seatTag={i === 0 ? "up" : undefined} /></div>
            <small className="stage-note">Illustration</small>
          </section>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [lead, ...rest] = visibleStories();
  return (
    <>
      <Opening />

      <section aria-labelledby="idea-heading" className="grid items-center gap-x-[clamp(2rem,6vw,6rem)] gap-y-10 bg-white pb-[clamp(4.5rem,10vw,9.5rem)] lg:grid-cols-[1.15fr_1fr] lg:pr-[var(--x)] lg:pt-[clamp(4.5rem,10vw,9.5rem)]">
        <Art art={illustrations.handover} sizes="(min-width: 64rem) 52vw, 100vw" bleed />
        <div className="grid justify-items-start gap-7 max-lg:px-[var(--x)]">
          <h2 id="idea-heading" className="t-display text-navy">The next generation is ready.</h2>
          <p className="t-statement">One generation carries the work. Then it passes the baton. The next runner is ready.</p>
          <dl className="grid gap-4">
            {[
              ["The giving hand", "The generation that has carried the work so far, handing on responsibility."],
              ["The receiving hand", "Young Liberians, ready to take the baton and run."],
              ["The baton and star", "What is passed on: leadership, and the country itself."],
            ].map(([term, def]) => (
              <div key={term}><dt className="t-subhead text-navy">{term}</dt><dd>{def}</dd></div>
            ))}
          </dl>
          <Link href="/about" className="btn btn-red">About Project 2029</Link>
        </div>
      </section>

      <section aria-labelledby="voices-heading" className="on-dark bg-red text-white">
        <div className="wrap grid items-end gap-x-[clamp(2rem,6vw,6rem)] gap-y-12 pt-[clamp(4.5rem,10vw,9.5rem)] md:grid-cols-[1.5fr_1fr]">
          <div className="grid justify-items-start gap-6 self-center md:pb-[clamp(4.5rem,10vw,9.5rem)]">
            <h2 id="voices-heading" className="t-shout">Hear it from us.</h2>
            <p className="t-lead max-w-[29em]">Young Liberians have something to say about jobs, schools, roads and who decides. We publish real people with their consent, never invented ones.</p>
            <Link href="/youth-voices" className="btn btn-parchment">Visit Youth Voices</Link>
          </div>
          <Art art={illustrations.conversation} tone="light" sizes="(min-width: 48rem) 34vw, 22rem" className="pb-4 max-md:max-w-xs" />
        </div>
      </section>
      {lead && (
        <section aria-label="Stories" className="bg-white">
          <ul className="wrap section grid gap-8 md:grid-cols-4">
            <li className="md:col-span-2"><StoryCard story={lead} /></li>
            {rest.slice(0, 2).map((s) => <li key={s.slug}><StoryCard story={s} /></li>)}
          </ul>
        </section>
      )}

      <section aria-labelledby="personal-heading">
        <div className="wrap section grid items-center gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 md:grid-cols-[1fr_1.7fr]">
          <div className="grid items-end gap-8 md:col-span-2 md:grid-cols-[1.6fr_1fr]">
            <h2 id="personal-heading" className="t-display text-navy">Politics is personal.</h2>
            <p className="t-statement">Start with what you pay for. Then ask which public decision touches it.</p>
          </div>
          <Art art={illustrations.everydayCosts} sizes="(min-width: 48rem) 34vw, 90vw" className="mx-auto w-full max-w-md" />
          <div>
            {/* Painted price boards, hung a little crooked. */}
            <ul className="grid gap-5">
              {signs.map((s) => (
                <li key={s.thing} className={`grid items-center gap-x-7 gap-y-2 border-4 border-navy p-5 lg:grid-cols-[minmax(9.5rem,0.75fr)_1.4fr] lg:px-7 lg:py-6 ${s.look}`}>
                  <h3 className="font-shout text-[clamp(2.75rem,5vw,4.9rem)] uppercase leading-[0.95]">{s.thing}</h3>
                  <div><p>{s.text}</p><SourceLine source="constitution" locator={s.locator} className="mt-2" /></div>
                </li>
              ))}
            </ul>
            <Link href="/resources/public-money" className="btn btn-red mt-9">Make it personal</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="facts-heading" className="on-dark overflow-clip bg-green text-white">
        <div className="wrap section grid items-center gap-12 md:grid-cols-2">
          <div className="grid justify-items-start gap-6">
            <h2 id="facts-heading" className="t-shout">Did you know?</h2>
            <Link href="/did-you-know" className="btn btn-parchment">More on Did You Know?</Link>
          </div>
          <FactCards facts={facts} />
        </div>
      </section>

      <section aria-labelledby="hands-heading" className="bg-white text-center">
        <div className="wrap grid justify-items-center pt-[clamp(4.5rem,10vw,9.5rem)]">
          <h2 id="hands-heading" className="font-shout text-[clamp(3.75rem,12vw,12.5rem)] uppercase leading-[0.98] text-navy">It&apos;s in your hands.</h2>
          <p className="t-statement mt-5 max-w-[32em]">One vote seems small. Until they add up. Find your way to take part.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link href="/get-involved" className="btn btn-red">Step up</Link>
            <Link href="/resources" className="btn text-navy">Read the guides</Link>
          </div>
          <figure className="mt-8 flex w-full max-w-[47.5rem] flex-col-reverse">
            <Image src={illustrations.raisedHands.src} alt={illustrations.raisedHands.alt} sizes="(min-width: 50rem) 47rem, 90vw" className="h-auto w-full" />
            <figcaption className="t-caption pb-3 text-stone">Illustration</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
