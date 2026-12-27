import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { illustrations } from "@/content/illustrations";
import { site } from "@/content/site";
import { SourceLine } from "./source-line";
import { Scene } from "./story-scene";
import { StoryScroll } from "./story-scroll";

const chapters = ["Home", "Voice", "Learn", "Prepare", "Hand on", "Your turn"];

/** The home page opening: six scenes, one path from a daily cost to taking part. */
export function Story() {
  return (
    <StoryScroll chapters={chapters}>
      <Scene index={0} kicker="Liberia · Youth-led · Non-partisan" art={illustrations.everydayCosts} lines={["It starts", "close to", "home."]} className="bg-parchment text-navy">
        <p className="t-lead mt-5 max-w-[34ch]">Fuel. Rice. School fees. Public decisions touch all three.</p>
        <p className="story-extra mt-3 max-w-[46ch] text-ink">{site.description}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/get-involved" className="btn btn-red">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
          <a href="#how" className="btn btn-line max-sm:!hidden">Skip the story</a>
        </div>
      </Scene>

      <Scene index={1} kicker="Chapter 2 · Voice" art={illustrations.conversation} lines={["Then someone", "says it", "out loud."]} className="on-dark bg-red text-white">
        <p className="t-lead mt-5 max-w-[34ch]">Jobs, schools, roads, and who decides. Young Liberians have something to say.</p>
        <Link href="/youth-voices" className="link-arrow mt-4">Visit Youth Voices <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={2} kicker="Chapter 3 · Learn" art={illustrations.studyCircle} lines={["So we learn", "how it", "works."]} className="on-dark bg-blue text-parchment">
        <p className="t-lead mt-5 max-w-[34ch]">A bill has to pass both houses of the Legislature. Knowing the path is where a say begins.</p>
        <SourceLine source="constitution" locator="Article 29" className="mt-3" />
        <Link href="/resources/bill-to-law" className="link-arrow mt-3">How a bill becomes law <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={3} kicker="Chapter 4 · Prepare" art={illustrations.workshop} lines={["Then we", "get ready", "to serve."]} className="on-dark bg-green text-white">
        <p className="t-lead mt-5 max-w-[34ch]">Project 2029 seeks to equip emerging leaders with knowledge, mentorship and practical skill.</p>
        <Link href="/pillars/prepare" className="link-arrow mt-4">See how we prepare <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={4} kicker="Chapter 5 · Hand on" art={illustrations.handover} lines={["The baton", "passes on."]} className="on-dark bg-navy text-parchment">
        <p className="t-lead mt-5 max-w-[34ch]">Those who carried the work hand it forward. The next runner is ready.</p>
        <Link href="/about" className="link-arrow mt-4">About Project 2029 <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={5} kicker="Chapter 6 · Your turn" art={illustrations.raisedHand} lines={["Now it’s", "your turn."]} className="on-dark bg-red text-white">
        <p className="t-lead mt-5 max-w-[34ch]">Join, learn, register and show up. Find your way to take part.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/get-involved" className="btn btn-parchment">Step up <ArrowRight aria-hidden="true" size={16} /></Link>
          <Link href="/resources" className="btn btn-line text-parchment">Read the guides</Link>
        </div>
        <p className="t-caption mt-4">{site.nonPartisan}</p>
      </Scene>
    </StoryScroll>
  );
}
