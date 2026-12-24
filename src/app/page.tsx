import { ArrowDown, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Art } from "@/components/art";
import { Marker, Stripes } from "@/components/brand";
import { Lines } from "@/components/page-opening";
import { PillarIndex } from "@/components/pillar-index";
import { SourceLine } from "@/components/source-line";
import { StoryCard } from "@/components/story-grid";
import { facts } from "@/content/facts";
import { illustrations } from "@/content/illustrations";
import { site } from "@/content/site";
import { visibleStories } from "@/content/stories";
import { pageMeta } from "@/lib/seo";
import { SocialDock } from "@/components/social-dock";
import { VideoDock } from "@/components/video-dock";

export const metadata: Metadata = { ...pageMeta("Who gets a seat?", site.description, "/"), title: { absolute: "Project 2029 · Who gets a seat?" } };

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function Hero() {
  const art = illustrations.emptySeat;
  return (
    <section className="grain overflow-hidden">
      <div className="grid lg:min-h-[min(52rem,calc(100svh-5.5rem))] lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]">
        <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,4rem)] pb-12 pt-12 lg:py-16 min-[90rem]:pl-[calc((100vw-90rem)/2+4rem)]">
          <p className="t-kicker rise text-red">Liberia · Youth-led · Non-partisan</p>
          <h1 className="mt-5 font-shout text-[clamp(4.25rem,21vw,8rem)] uppercase leading-[0.9] text-navy lg:text-[clamp(4.5rem,8.6vw,10rem)]">
            <Lines lines={["Who gets", "a seat?"]} />
          </h1>
          <p className="t-lead rise mt-7 max-w-[34ch]" style={d(0.25)}>{site.description}</p>
          <div className="rise mt-9 flex flex-wrap gap-4" style={d(0.35)}>
            <a href="#the-idea" className="btn btn-red">Explore the Project <ArrowDown aria-hidden="true" size={16} /></a>
            <Link href="/get-involved" className="btn btn-line text-navy">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
        <figure className="flex min-w-0 flex-col bg-navy text-parchment">
          {/* The chair position is expressed against the artwork's own aspect ratio. */}
          <div className="curtain relative flex-1 overflow-hidden [container-type:size] max-lg:aspect-[4/3]">
            <div className="absolute left-[max((100cqw-max(100cqw,136.75cqh))*0.4,max(100cqw,136.75cqh)*-0.1)] top-1/2 aspect-[1102/806] w-[max(100cqw,136.75cqh)] -translate-y-1/2">
              <Image src={art.src} alt={art.alt} priority fetchPriority="high" fill sizes="(min-width: 64rem) 70vw, 100vw" quality={75} className="object-cover" />
              {/* Spotlight on the empty chair: the room dims, the seat stays lit. */}
              <span aria-hidden="true" className="seat-spotlight absolute inset-0" />
              <span aria-hidden="true" className="absolute left-[18.2%] top-[50.4%] -ml-[6%] -mt-[6%] aspect-square w-[12%]">
                <span className="seat-pulse absolute inset-0 rounded-full border-4 border-gold" />
                <span className="seat-ring absolute inset-0 rounded-full border-[5px] border-gold" />
                <span className="seat-tag t-kicker absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap bg-gold px-3 py-2 text-ink after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-x-8 after:border-t-8 after:border-x-transparent after:border-t-gold">
                  Your seat?
                </span>
              </span>
            </div>
          </div>
          <figcaption className="t-caption flex flex-wrap items-center justify-between gap-2 border-t-4 border-gold px-5 py-3 sm:pr-48">
            <span className="font-bold uppercase tracking-widest">Illustration</span>
            <span>One seat at the table, still empty. Whose is it?</span>
          </figcaption>
        </figure>
      </div>
      <Stripes animate="load" className="h-11" />
    </section>
  );
}

export default function Home() {
  const stories = visibleStories();
  const [lead, ...rest] = stories;
  return (
    <>
      <Hero />
      <VideoDock />
      <SocialDock />

      <section id="the-idea" aria-labelledby="idea-heading" className="on-dark bg-navy text-parchment">
        <div className="wrap section">
          <h2 id="idea-heading" data-reveal="up" className="t-display max-w-[14ch]">The next generation is <Marker className="text-gold"><span className="text-gold">ready.</span></Marker></h2>
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
            <Art art={illustrations.handover} tone="light" sizes="(min-width: 64rem) 58vw, 100vw" className="lg:col-span-7" />
            <div className="lg:col-span-5">
              <p data-reveal="up" className="t-statement">One generation carries the work. Then it passes the baton. The next runner is ready.</p>
              <dl className="mt-10">
                {[
                  ["The giving hand", "The generation that has carried the work so far, handing on responsibility."],
                  ["The receiving hand", "Young Liberians, ready to take the baton and run."],
                  ["The baton and star", "What is passed on: leadership, and the country itself."],
                ].map(([term, def], i) => (
                  <div key={term} data-reveal="up" style={d(i * 0.1)} className="border-t border-parchment/30 py-5">
                    <dt className="t-kicker text-gold">{term}</dt>
                    <dd className="mt-2">{def}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/about" className="link-arrow">About Project 2029 <ArrowRight aria-hidden="true" size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className="grain">
        <div className="wrap section">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="pillars-heading" data-reveal="up" className="t-display text-navy">Seven pillars.<br />One seat.</h2>
            <p data-reveal="up" className="t-lead max-w-sm">Choose where to begin. Each pillar opens into its own story, questions and things you can do.</p>
          </div>
          <PillarIndex />
          <Link href="/pillars" className="link-arrow mt-8 text-navy">See how the pillars connect <ArrowRight aria-hidden="true" size={16} /></Link>
        </div>
      </section>

      <section aria-labelledby="voices-heading" className="bg-white">
        <div className="wrap section">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <Art art={illustrations.conversation} sizes="(min-width: 64rem) 40vw, 100vw" className="lg:col-span-5" />
            <div className="lg:col-span-7 lg:pb-8">
              <p className="t-kicker text-red">Youth Voices</p>
              <h2 id="voices-heading" data-reveal="up" className="t-display mt-4 text-navy">Hear it from us.</h2>
              <p data-reveal="up" className="t-lead mt-6 max-w-xl">Young Liberians have something to say about jobs, schools, roads and who decides. We publish real people with their consent, never invented ones.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/youth-voices" className="btn btn-navy">Visit Youth Voices <ArrowRight aria-hidden="true" size={16} /></Link>
              </div>
            </div>
          </div>
          {lead && (
            <ul className="mt-16 grid gap-8 md:grid-cols-4">
              <li className="md:col-span-2"><StoryCard story={lead} /></li>
              {rest.slice(0, 2).map((s) => <li key={s.slug}><StoryCard story={s} /></li>)}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="personal-heading" className="on-dark bg-blue text-parchment">
        <div className="wrap section grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="personal-heading" data-reveal="up" className="t-display">Politics is <Marker className="text-gold">personal.</Marker></h2>
            <p data-reveal="up" className="t-lead mt-8 max-w-xl">Start with what you pay for. Then ask which public decision touches it.</p>
            <ul className="mt-10">
              {[
                { thing: "Fuel", text: "The Legislature has power to levy taxes, duties and other revenues.", locator: "Article 34(d)" },
                { thing: "Rice", text: "Financial bills, including duties on imports, must begin in the House of Representatives.", locator: "Article 34(d)(i)" },
                { thing: "School fees", text: "The Republic is to provide equal access to education, to the extent of available resources.", locator: "Article 6" },
              ].map((item, i) => (
                <li key={item.thing} data-reveal="up" style={d(i * 0.1)} className="grid gap-x-8 gap-y-2 border-t-2 border-parchment/40 py-6 sm:grid-cols-[11rem_1fr]">
                  <h3 className="t-title">{item.thing}</h3>
                  <div><p className="font-semibold">{item.text}</p><SourceLine source="constitution" locator={item.locator} className="mt-2" /></div>
                </li>
              ))}
            </ul>
            <Link href="/pillars/politics-is-personal" className="btn btn-parchment mt-6">Make it personal <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
          <Art art={illustrations.everydayCosts} tone="light" sizes="(min-width: 64rem) 36vw, 90vw" className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none lg:self-center" />
        </div>
      </section>

      <section aria-labelledby="facts-heading" className="grain">
        <div className="wrap section">
          <h2 id="facts-heading" data-reveal="up" className="t-display text-navy">Did you know?</h2>
          <dl className="mt-14 grid gap-y-16 md:grid-cols-12 md:gap-x-10">
            {facts.map((f, i) => (
              <div key={f.id} data-reveal="up" style={d((i % 2) * 0.12)} className={`flex flex-col border-t-4 border-navy pt-6 ${i % 3 === 0 ? "md:col-span-7" : "md:col-span-5"}`}>
                <dt className="t-subhead order-2 mt-4 max-w-[30ch] text-navy">{f.label}</dt>
                <dd className="contents">
                  <p className={`t-number order-1 ${i % 2 === 0 ? "text-red" : "text-navy"}`}>{f.figure}</p>
                  <p className="order-3 mt-2">{f.detail}</p>
                  <SourceLine source={f.source} locator={f.locator} className="order-4 mt-3 text-stone" />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="hands-heading" className="on-dark overflow-hidden bg-red text-parchment">
        <div className="wrap grid items-end gap-10 pt-[clamp(4rem,9vw,8.5rem)] lg:grid-cols-2">
          <div className="pb-4 lg:pb-[clamp(4rem,9vw,8.5rem)]">
            <h2 id="hands-heading" data-reveal="up" className="t-display max-w-[9ch] !text-[clamp(3.75rem,9vw,8.5rem)]">It&apos;s in your hands.</h2>
            <p data-reveal="up" className="t-lead mt-8 max-w-md text-white">One vote seems small. Until they add up. Find your way to take part.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/get-involved" className="btn btn-parchment">Step up <ArrowRight aria-hidden="true" size={16} /></Link>
              <Link href="/resources" className="btn btn-line text-parchment">Read the guides</Link>
            </div>
          </div>
          <figure>
            <div className="relative">
              <Stripes className="aspect-[4/3] w-full" />
              <div data-reveal="up" style={d(0.45)} className="absolute inset-x-[4%] bottom-0">
                <Image src={illustrations.raisedHands.src} alt={illustrations.raisedHands.alt} sizes="(min-width: 64rem) 46vw, 92vw" className="h-auto w-full" />
              </div>
            </div>
            <figcaption className="t-caption py-3 font-bold uppercase tracking-widest">Illustration</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
