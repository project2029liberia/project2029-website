import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Art } from "@/components/art";
import { BigList } from "@/components/big-list";
import { Stage } from "@/components/page-opening";
import { DraftBadge, StoryGrid } from "@/components/story-grid";
import { VoiceStudio } from "@/components/voice-studio";
import { illustrations } from "@/content/illustrations";
import { visibleStories } from "@/content/stories";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Youth Voices", "Stories and views from young Liberians, published only with recorded consent.", "/youth-voices");

const promise = ["Your words and picture appear only with your recorded consent.", "Anyone under 18 also needs a guardian's consent.", "We talk about policies and institutions, not individuals.", "No candidate or party messages."];

export default function YouthVoices() {
  const stories = visibleStories();
  const featured = stories.find((s) => s.featured);
  return (
    <>
      <Stage tone="red" form="bubble" label="Seventy-three chairs in the shape of a speech bubble. The gold chair sits beside it." title="Youth voices." lead="What we see on our street is evidence. Say it, and be heard.">
        <a href="#say" className="btn btn-navy">Put it in your words.</a>
      </Stage>

      <section id="say" aria-labelledby="studio-h" className="bg-white">
        <div className="wrap section">
          <h2 id="studio-h" className="t-display text-navy">Put it in your words.</h2>
          <p className="t-statement mb-10 mt-5 max-w-[32em]">Two hundred characters. One problem, one thing that would help. Draft it here and share it yourself.</p>
          <VoiceStudio />
        </div>
      </section>

      <section aria-labelledby="featured-h" className="on-dark bg-blue text-parchment">
        {featured ? (
          <article className="wrap section grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <figure>
              <Image src={illustrations.studyCircle.src} alt="" sizes="(min-width: 64rem) 50vw, 100vw" className="h-auto w-full" />
              <figcaption className="t-caption mt-2">Illustration</figcaption>
            </figure>
            <div className="grid justify-items-start gap-5">
              <p className="t-kicker">Featured story, {featured.category.toLowerCase()}</p>
              <h2 id="featured-h" className="t-title">{featured.title}</h2>
              <p className="t-lead">{featured.summary}</p>
              {featured.status === "placeholder" && <DraftBadge />}
              <Link href={`/youth-voices/${featured.slug}`} className="btn btn-parchment">Read the story</Link>
            </div>
          </article>
        ) : (
          <div className="wrap grid items-end gap-x-[clamp(2rem,6vw,6rem)] gap-y-12 pt-[clamp(4.5rem,10vw,9.5rem)] md:grid-cols-[1.5fr_1fr]">
            <div className="grid justify-items-start gap-6 self-center md:pb-[clamp(4.5rem,10vw,9.5rem)]">
              <h2 id="featured-h" className="t-shout">The first story is still to come.</h2>
              <p className="t-lead max-w-[29em]">We have not published any stories yet. We will not fill the space with made-up names or quotes.</p>
              <Link href="/get-involved" className="btn btn-parchment">Tell us you want to speak</Link>
            </div>
            <Art art={illustrations.conversation} tone="light" sizes="(min-width: 48rem) 34vw, 22rem" className="pb-4 max-md:max-w-xs" />
          </div>
        )}
      </section>

      {stories.length > 0 && (
        <section aria-labelledby="all-h">
          <div className="wrap section">
            <h2 id="all-h" className="t-title mb-8 text-navy">All stories</h2>
            <StoryGrid stories={stories} />
          </div>
        </section>
      )}

      <BigList id="consent-h" title="Our promise" items={promise} tone="on-dark bg-navy text-parchment" />
    </>
  );
}
