import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PillarIndex } from "@/components/pillar-index";
import { PillarStory } from "@/components/pillar-story";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Our Pillars", "The five strategic pillars of Project 2029: Identify, Vet, Prepare, Elect and Account.", "/pillars");

export default function Pillars() {
  return (
    <>
      <PillarStory />

      <section id="all-pillars" aria-labelledby="all-h">
        <div className="wrap section">
          <h2 id="all-h" data-reveal="up" className="t-display mb-14 text-navy">All five.</h2>
          <div className="-mx-[clamp(1.25rem,4vw,4rem)]"><PillarIndex /></div>
          <Link href="/did-you-know" className="link-arrow mt-12 text-navy">Did you know? Facts that make the case <ArrowRight aria-hidden="true" size={16} /></Link>
        </div>
      </section>
    </>
  );
}
