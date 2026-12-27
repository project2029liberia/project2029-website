import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { illustrations, type IllustrationKey } from "@/content/illustrations";
import { pillars, toneClass } from "@/content/pillars";
import { Scene } from "./story-scene";
import { StoryScroll } from "./story-scroll";

/** Pictures for the story. The pillar pages keep their own. */
const art: Record<string, IllustrationKey> = {
  identify: "raisedHand", vet: "conversation", prepare: "workshop", elect: "raisedHands", account: "everydayCosts",
};

/** The Our Pillars opening: one chapter for each step of the pipeline. */
export function PillarStory() {
  return (
    <StoryScroll chapters={["Overview", ...pillars.map((p) => p.title)]}>
      <Scene index={0} kicker="Our Pillars" art={illustrations.studyCircle} lines={["Five pillars.", "One pipeline."]} className="bg-white text-navy">
        <p className="t-lead mt-5 max-w-[36ch]">Identify. Vet. Prepare. Elect. Account. This is how the movement does its work.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/get-involved" className="btn btn-red">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
          <a href="#all-pillars" className="btn btn-line">See all five</a>
        </div>
      </Scene>

      {pillars.map((p, i) => (
        <Scene key={p.slug} index={i + 1} kicker={`Pillar ${p.number}`} art={illustrations[art[p.slug]!]} lines={[`${p.title}.`]}
          imgClassName={p.slug === "elect" ? "brightness-0 invert" : ""} className={toneClass[p.tone]}>
          <p className="t-lead mt-5 max-w-[34ch]">{p.idea}</p>
          <p className="story-extra mt-3 max-w-[50ch]">{p.detail}</p>
          <Link href={`/pillars/${p.slug}`} className="link-arrow mt-4">Open the {p.title} pillar <ArrowRight aria-hidden="true" size={16} /></Link>
        </Scene>
      ))}
    </StoryScroll>
  );
}
