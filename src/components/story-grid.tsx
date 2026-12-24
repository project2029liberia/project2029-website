"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { illustrations } from "@/content/illustrations";
import type { Story } from "@/content/stories";

export function DraftBadge() {
  return <span className="inline-block bg-lime px-2 py-1 text-xs font-bold uppercase tracking-wider text-ink">Placeholder · not approved</span>;
}

export function StoryCard({ story }: { story: Story }) {
  const art = illustrations[story.art];
  return (
    <article className="group relative">
      <div className="aspect-[4/3] overflow-hidden bg-navy">
        <Image src={art.src} alt="" sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 90vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <p className="t-kicker mt-4 text-red">{story.category}</p>
      <h3 className="t-subhead mt-2 text-navy">
        <Link href={`/youth-voices/${story.slug}`} className="after:absolute after:inset-0">{story.title}</Link>
      </h3>
      <p className="mt-2">{story.summary}</p>
      {story.status === "placeholder" && <p className="mt-3"><DraftBadge /></p>}
      <p aria-hidden="true" className="link-arrow text-navy">Read more <ArrowRight size={16} /></p>
    </article>
  );
}

export function StoryGrid({ stories }: { stories: Story[] }) {
  const categories = [...new Set(stories.map((s) => s.category))];
  const counties = [...new Set(stories.flatMap((s) => (s.person ? [s.person.county] : [])))];
  const [category, setCategory] = useState<string>("All");
  const [county, setCounty] = useState("All");
  const shown = stories.filter((s) => (category === "All" || s.category === category) && (county === "All" || s.person?.county === county));

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4 text-navy">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        {/* The county filter appears only once published stories carry counties. */}
        {counties.length > 0 && (
          <label className="flex items-center gap-2 font-semibold">County
            <select className="field !w-auto" value={county} onChange={(e) => setCounty(e.target.value)}>
              {["All", ...counties].map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        )}
      </div>
      <p role="status" className="sr-only">{shown.length} stories shown</p>
      <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => <li key={s.slug}><StoryCard story={s} /></li>)}
      </ul>
    </div>
  );
}
