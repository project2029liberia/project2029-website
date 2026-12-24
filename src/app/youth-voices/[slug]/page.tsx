import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/art";
import { Breadcrumbs, Lines } from "@/components/page-opening";
import { ReadingProgress } from "@/components/reading-progress";
import { Share } from "@/components/share";
import { DraftBadge, StoryCard } from "@/components/story-grid";
import { illustrations } from "@/content/illustrations";
import { visibleStories } from "@/content/stories";
import { SITE_URL } from "@/lib/env";
import { pageMeta } from "@/lib/seo";

// With no published stories every story address is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  const list = visibleStories();
  return list.length ? list.map((s) => ({ slug: s.slug })) : [{ slug: "none" }];
}

const find = (slug: string) => visibleStories().find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/youth-voices/[slug]">): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  return { ...pageMeta(s.title, s.summary, `/youth-voices/${s.slug}`), ...(s.status === "placeholder" ? { robots: { index: false } } : {}) };
}

export default async function StoryPage({ params }: PageProps<"/youth-voices/[slug]">) {
  const story = find((await params).slug);
  if (!story) notFound();
  const related = visibleStories().filter((s) => s.slug !== story.slug).slice(0, 3);
  const path = `/youth-voices/${story.slug}`;
  return (
    <>
      <ReadingProgress target="story" />
      <article id="story">
        <header className="grain">
          <div className="wrap max-w-5xl py-10">
            <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/youth-voices", label: "Youth Voices" }, { label: story.category }]} />
            <p className="t-kicker mt-10 text-red">{story.category}</p>
            <h1 className="t-display mt-4 text-navy"><Lines lines={[story.title]} /></h1>
            <p className="t-lead mt-6">{story.summary}</p>
            {story.status === "placeholder" && <p className="mt-5"><DraftBadge /></p>}
          </div>
        </header>
        <div className="wrap max-w-5xl">
          <Art art={illustrations[story.art]} priority sizes="(min-width: 64rem) 56rem, 100vw" />
        </div>
        <div className="wrap max-w-3xl py-14">
          <div className="prose-civic text-lg">{story.body.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="mt-12 border-t-2 border-navy pt-8 text-navy"><Share title={story.title} path={path} url={SITE_URL} /></div>
          <Link href="/youth-voices" className="link-arrow mt-6 text-navy"><ArrowLeft aria-hidden="true" size={16} /> All youth voices</Link>
        </div>
      </article>
      {related.length > 0 && (
        <section aria-labelledby="related-h" className="bg-white">
          <div className="wrap section">
            <h2 id="related-h" className="t-title mb-10 text-navy">Related stories</h2>
            <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{related.map((s) => <li key={s.slug}><StoryCard story={s} /></li>)}</ul>
          </div>
        </section>
      )}
    </>
  );
}
