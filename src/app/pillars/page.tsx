import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Stripes } from "@/components/brand";
import { PillarIndex } from "@/components/pillar-index";
import { PillarStory } from "@/components/pillar-story";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Our Pillars", "The five strategic pillars of Project 2029: Identify, Vet, Prepare, Elect and Account.", "/pillars");

export default function Pillars() {
  return (
    <>
      <PillarStory />
      <Stripes className="h-11" />

      <section id="all-pillars" aria-labelledby="all-h" className="grain">
        <div className="wrap section">
          <h2 id="all-h" data-reveal="up" className="t-display mb-14 text-navy">All five.</h2>
          <PillarIndex />
          <Link href="/did-you-know" className="link-arrow mt-12 text-navy">Did you know? Facts that make the case <ArrowRight aria-hidden="true" size={16} /></Link>
        </div>
      </section>
    </>
  );
}
