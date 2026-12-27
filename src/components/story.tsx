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
      <Scene index={0} tone="red" kicker="Liberia · Youth-led · Non-partisan" art={illustrations.everydayCosts} lines={["It starts", "close to", "home."]}>
        <p className="t-lead mt-5 max-w-[34ch]">Fuel. Rice. School fees. Public decisions touch all three.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/get-involved" className="btn btn-tone">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
          <a href="#how" className="btn btn-line max-sm:!hidden">Skip the story</a>
        </div>
        <p className="mt-6 max-w-[46ch]">{site.description}</p>
      </Scene>

      <Scene index={1} tone="navy" kicker="Chapter 2 · Voice" art={illustrations.conversation} lines={["Then someone", "says it", "out loud."]}>
        <p className="t-lead mt-5 max-w-[34ch]">Jobs, schools, roads, and who decides. Young Liberians have something to say.</p>
        <Link href="/youth-voices" className="link-arrow mt-4">Visit Youth Voices <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={2} tone="blue" kicker="Chapter 3 · Learn" art={illustrations.studyCircle} lines={["So we learn", "how it", "works."]}>
        <p className="t-lead mt-5 max-w-[34ch]">A bill has to pass both houses of the Legislature. Knowing the path is where a say begins.</p>
        <SourceLine source="constitution" locator="Article 29" className="mt-3" />
        <Link href="/resources/bill-to-law" className="link-arrow mt-3">How a bill becomes law <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={3} tone="green" kicker="Chapter 4 · Prepare" art={illustrations.workshop} lines={["Then we", "get ready", "to serve."]}>
        <p className="t-lead mt-5 max-w-[34ch]">Project 2029 seeks to equip emerging leaders with knowledge, mentorship and practical skill.</p>
        <Link href="/pillars/prepare" className="link-arrow mt-4">See how we prepare <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={4} tone="gold" kicker="Chapter 5 · Hand on" art={illustrations.handover} lines={["The baton", "passes on."]}>
        <p className="t-lead mt-5 max-w-[34ch]">Those who carried the work hand it forward. The next runner is ready.</p>
        <Link href="/about" className="link-arrow mt-4">About Project 2029 <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={5} tone="ink" kicker="Chapter 6 · Your turn" art={illustrations.raisedHand} lines={["Now it’s", "your turn."]}>
        <p className="t-lead mt-5 max-w-[34ch]">Join, learn, register and show up. Find your way to take part.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/get-involved" className="btn btn-tone">Step up <ArrowRight aria-hidden="true" size={16} /></Link>
          <Link href="/resources" className="btn btn-line">Read the guides</Link>
        </div>
        <p className="t-caption mt-4">{site.nonPartisan}</p>
      </Scene>
    </StoryScroll>
  );
}
