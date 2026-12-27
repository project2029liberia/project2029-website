import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { illustrations, type Illustration } from "@/content/illustrations";
import { site } from "@/content/site";
import { FuelGauge } from "./art";
import { Lines } from "./page-opening";
import { SourceLine } from "./source-line";
import { StoryScroll } from "./story-scroll";

const chapters = ["Home", "Voice", "Learn", "Prepare", "Hand on", "Your turn"];

function Scene({ index, art, className, lead = false, lines, children }: {
  index: number; art: Illustration; className: string; lead?: boolean; lines: string[]; children: ReactNode;
}) {
  const id = `story-${index}`;
  const heading = "font-shout text-[length:var(--story-title)] uppercase leading-[0.95]";
  return (
    <article aria-labelledby={id} data-scene className={`story-scene ${className}`} style={{ zIndex: index }}>
      <div className={`wrap story-grid ${index % 2 ? "story-flip" : ""}`}>
        <div className="story-words">
          <p className="t-kicker">{lead ? "Liberia · Youth-led · Non-partisan" : `Chapter ${index + 1} · ${chapters[index]}`}</p>
          {lead
            ? <h1 id={id} className={`mt-4 ${heading}`}><Lines lines={lines} /></h1>
            : <h2 id={id} className={`mt-4 ${heading}`}>{lines.map((l) => <span key={l} className="block">{l}</span>)}</h2>}
          {children}
        </div>
        <figure className="story-art">
          <div className="story-frame">
            <div className="story-picture relative" style={{ "--ratio": art.src.width / art.src.height } as CSSProperties}>
              <Image src={art.src} alt={art.alt} fill sizes="(min-width: 64rem) 45vw, 92vw" priority={lead} className="object-contain" />
              {art.id === "everyday-costs" && <FuelGauge />}
              <figcaption className="t-caption absolute inset-x-0 top-full pt-1 text-center font-bold uppercase tracking-widest">Illustration</figcaption>
            </div>
          </div>
        </figure>
      </div>
    </article>
  );
}

/** The home page opening: six scenes, one path from a daily cost to taking part. */
export function Story() {
  return (
    <StoryScroll chapters={chapters}>
      <Scene index={0} lead art={illustrations.everydayCosts} lines={["It starts", "close to", "home."]} className="bg-parchment text-navy">
        <p className="t-lead mt-5 max-w-[34ch]">Fuel. Rice. School fees. Public decisions touch all three.</p>
        <p className="story-extra mt-3 max-w-[46ch] text-ink">{site.description}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/get-involved" className="btn btn-red">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
          <a href="#how" className="btn btn-line max-sm:!hidden">Skip the story</a>
        </div>
      </Scene>

      <Scene index={1} art={illustrations.conversation} lines={["Then someone", "says it", "out loud."]} className="on-dark bg-red text-white">
        <p className="t-lead mt-5 max-w-[34ch]">Jobs, schools, roads, and who decides. Young Liberians have something to say.</p>
        <Link href="/youth-voices" className="link-arrow mt-4">Visit Youth Voices <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={2} art={illustrations.studyCircle} lines={["So we learn", "how it", "works."]} className="on-dark bg-blue text-parchment">
        <p className="t-lead mt-5 max-w-[34ch]">A bill has to pass both houses of the Legislature. Knowing the path is where a say begins.</p>
        <SourceLine source="constitution" locator="Article 29" className="mt-3" />
        <Link href="/resources/bill-to-law" className="link-arrow mt-3">How a bill becomes law <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={3} art={illustrations.workshop} lines={["Then we", "get ready", "to serve."]} className="on-dark bg-green text-white">
        <p className="t-lead mt-5 max-w-[34ch]">Project 2029 seeks to equip emerging leaders with knowledge, mentorship and practical skill.</p>
        <Link href="/pillars/prepare" className="link-arrow mt-4">See how we prepare <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={4} art={illustrations.handover} lines={["The baton", "passes on."]} className="on-dark bg-navy text-parchment">
        <p className="t-lead mt-5 max-w-[34ch]">Those who carried the work hand it forward. The next runner is ready.</p>
        <Link href="/about" className="link-arrow mt-4">About Project 2029 <ArrowRight aria-hidden="true" size={16} /></Link>
      </Scene>

      <Scene index={5} art={illustrations.raisedHand} lines={["Now it’s", "your turn."]} className="on-dark bg-red text-white">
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
