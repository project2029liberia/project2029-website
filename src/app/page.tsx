import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Marker } from "@/components/brand";
import { PillarIndex } from "@/components/pillar-index";
import { Story } from "@/components/story";
import { StoryCard } from "@/components/story-grid";
import { site } from "@/content/site";
import { visibleStories } from "@/content/stories";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = { ...pageMeta("Carry it forward", site.description, "/"), title: { absolute: "Project 2029 · Carry it forward" } };

export default function Home() {
  const stories = visibleStories();
  const [lead, ...rest] = stories;
  return (
    <>
      <Story />

      <div aria-hidden="true" className="relative z-10 overflow-x-clip">
      <div className="band tone tone-gold py-4">
        <p className="font-shout text-[clamp(3rem,8vw,7rem)] uppercase leading-none">{"Our future. Our voices. Our seat at the table. ".repeat(3)}</p>
      </div>
      </div>

      <section id="how" aria-labelledby="pillars-heading">
        <div className="wrap section">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="pillars-heading" data-reveal="up" className="t-display text-navy">How we<br />get there.</h2>
            <p data-reveal="up" className="t-lead max-w-sm">Five pillars carry the story forward. Choose where to begin.</p>
          </div>
        </div>
        <PillarIndex />
        <div className="wrap py-10">
          <Link href="/pillars" className="link-arrow text-navy">See how the pillars connect <ArrowRight aria-hidden="true" size={16} /></Link>
        </div>
      </section>

      <section aria-labelledby="voices-heading" className="tone tone-red on-dark">
        <div className="wrap section">
          <h2 id="voices-heading" data-reveal="up" className="t-poster">The next chapter <Marker className="text-gold">is yours.</Marker></h2>
          <p data-reveal="up" className="t-lead mt-6 max-w-xl">We publish real people with their consent, never invented ones.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/youth-voices" className="btn btn-tone">Tell your story <ArrowRight aria-hidden="true" size={16} /></Link>
            <Link href="/did-you-know" className="btn btn-line">Did you know?</Link>
          </div>
          {lead && (
            <ul className="mt-16 grid gap-8 md:grid-cols-4">
              <li className="md:col-span-2"><StoryCard story={lead} /></li>
              {rest.slice(0, 2).map((s) => <li key={s.slug}><StoryCard story={s} /></li>)}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
