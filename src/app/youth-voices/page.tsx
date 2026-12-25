import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Lines } from "@/components/page-opening";
import { DraftBadge, StoryGrid } from "@/components/story-grid";
import { VoiceStudio } from "@/components/voice-studio";
import { illustrations } from "@/content/illustrations";
import { visibleStories } from "@/content/stories";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Youth Voices", "Stories and views from young Liberians, published only with recorded consent.", "/youth-voices");

export default function YouthVoices() {
  const stories = visibleStories();
  const featured = stories.find((s) => s.featured);
  return (
    <>
      <header className="on-dark overflow-hidden bg-red text-parchment">
        <div className="wrap flex flex-col justify-between gap-10 py-14">
          <p className="t-kicker">Youth Voices · Real people, with consent</p>
          <h1 className="t-shout"><Lines lines={["Youth", "voices."]} /></h1>
          <p className="t-statement rise max-w-2xl" style={{ "--d": "0.25s" } as React.CSSProperties}>What we see on our street is evidence. Say it, and be heard.</p>
        </div>
      </header>

      <section aria-labelledby="featured-h" className="wrap section">
        {featured ? (
          <article className="grid items-center gap-10 lg:grid-cols-12">
            <div className="bg-navy lg:col-span-7">
              <Image src={illustrations.studyCircle.src} alt="" priority sizes="(min-width: 64rem) 55vw, 100vw" className="h-auto w-full" />
            </div>
            <div className="lg:col-span-5">
              <p className="t-kicker text-red">Featured story · {featured.category}</p>
              <h2 id="featured-h" className="t-title mt-4 text-navy">{featured.title}</h2>
              <p className="t-lead mt-4">{featured.summary}</p>
              {featured.status === "placeholder" && <p className="mt-4"><DraftBadge /></p>}
              <Link href={`/youth-voices/${featured.slug}`} className="btn btn-navy mt-7">Read the story <ArrowRight aria-hidden="true" size={16} /></Link>
            </div>
          </article>
        ) : (
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Image src={illustrations.conversation.src} alt={illustrations.conversation.alt} sizes="(min-width: 64rem) 40vw, 100vw" className="h-auto w-full lg:col-span-5" />
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 id="featured-h" className="t-title text-navy">The first story is still to come.</h2>
              <p className="t-lead mt-6">We have not published any stories yet. We will not fill the space with made-up names or quotes.</p>
              <Link href="/get-involved" className="btn btn-red mt-8">Tell us you want to speak <ArrowRight aria-hidden="true" size={16} /></Link>
              <p className="t-caption mt-6 text-stone">The picture is an illustration.</p>
            </div>
          </div>
        )}
      </section>

      {stories.length > 0 && (
        <section aria-labelledby="all-h" className="bg-white">
          <div className="wrap section">
            <h2 id="all-h" className="t-title mb-8 text-navy">All stories</h2>
            <StoryGrid stories={stories} />
          </div>
        </section>
      )}

      <section aria-labelledby="studio-h" className="on-dark bg-green text-white">
        <div className="wrap section">
          <h2 id="studio-h" data-reveal="up" className="t-display text-parchment">Put it in your words.</h2>
          <p className="t-lead mb-10 mt-5 max-w-xl">Two hundred characters. One problem, one thing that would help. Draft it here and share it yourself.</p>
          <VoiceStudio />
        </div>
      </section>

      <section aria-labelledby="consent-h" className="wrap section grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4"><ShieldCheck aria-hidden="true" size={48} className="text-green" /><h2 id="consent-h" className="t-title mt-4 text-navy">Our promise</h2></div>
        <ul className="lg:col-span-8">
          {["Your words and picture appear only with your recorded consent.", "Anyone under 18 also needs a guardian's consent.", "We talk about policies and institutions, not individuals.", "No candidate or party messages."].map((t) => (
            <li key={t} className="t-statement border-t-2 border-navy py-5 text-navy">{t}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
