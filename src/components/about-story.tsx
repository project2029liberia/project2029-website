import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { positioningMore } from "@/content/identity";
import { illustrations } from "@/content/illustrations";
import { site } from "@/content/site";
import { Scene } from "./story-scene";
import { StoryScroll } from "./story-scroll";

const chapters = ["Who we are", "The work", "Readiness", "Generations", "Independence", "Your part"];
const kicker = (i: number) => `Chapter ${i + 1} · ${chapters[i]}`;

/** The About page opening: why the movement exists, told before the formal statements. */
export function AboutStory() {
  return (
    <StoryScroll chapters={chapters}>
      <Scene index={0} kicker="About Project 2029" art={illustrations.conversation} lines={["Who", "we are."]} className="bg-parchment text-navy">
        <p className="t-lead mt-5 max-w-[46ch]">{site.description}</p>
        <p className="story-extra mt-3 max-w-[46ch] text-ink">{positioningMore}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/get-involved" className="btn btn-red">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
          <a href="#mission" className="btn btn-line max-sm:!hidden">Skip the story</a>
        </div>
      </Scene>

      <Scene index={1} kicker={kicker(1)} art={illustrations.studyCircle} lines={["Leading", "is work."]} className="on-dark bg-blue text-parchment">
        <p className="t-lead mt-5 max-w-[34ch]">Reading bills, weighing budgets, listening to a district and answering to it.</p>
      </Scene>

      <Scene index={2} kicker={kicker(2)} art={illustrations.workshop} lines={["Ready before", "the day", "comes."]} className="on-dark bg-green text-white">
        <p className="t-lead mt-5 max-w-[38ch]">Project 2029 exists to help young Liberians get ready for that work, and to make the case that they should be considered for it.</p>
      </Scene>

      <Scene index={3} kicker={kicker(3)} art={illustrations.handover} lines={["Nobody is", "pushed aside."]} className="on-dark bg-navy text-parchment">
        <p className="t-lead mt-5 max-w-[34ch]">One generation hands leadership to the next. The race is carried forward.</p>
      </Scene>

      <Scene index={4} kicker={kicker(4)} art={illustrations.raisedHands} lines={["No party.", "No candidate."]} className="bg-parchment text-navy">
        <p className="t-lead mt-5 max-w-[34ch]">{site.nonPartisan} We talk about policies and institutions, never about individual officials.</p>
      </Scene>

      <Scene index={5} kicker={kicker(5)} art={illustrations.raisedHand} lines={["Where do", "you fit?"]} className="on-dark bg-red text-white">
        <p className="t-lead mt-5 max-w-[34ch]">Young Liberians, older generations, legislators and institutions: each has a part.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/get-involved" className="btn btn-parchment">Step up <ArrowRight aria-hidden="true" size={16} /></Link>
          <a href="#everyone" className="btn btn-line text-parchment">Find your part</a>
        </div>
      </Scene>
    </StoryScroll>
  );
}
