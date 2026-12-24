import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadButton } from "@/components/download-button";
import { Breadcrumbs, Lines } from "@/components/page-opening";
import { ReadingProgress } from "@/components/reading-progress";
import { Share } from "@/components/share";
import { SourceLine } from "@/components/source-line";
import { getResource, resources } from "@/content/resources";
import { SITE_URL } from "@/lib/env";
import { fileSize } from "@/lib/files";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => resources.map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const r = getResource((await params).slug);
  return r ? pageMeta(r.title, r.description, `/resources/${r.slug}`) : {};
}

export default async function ResourcePage({ params }: PageProps<"/resources/[slug]">) {
  const resource = getResource((await params).slug);
  if (!resource) notFound();
  const others = resources.filter((r) => r !== resource);
  return (
    <>
      <ReadingProgress target="article" />
      <header className="on-dark bg-navy text-parchment">
        <div className="wrap py-10">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/resources", label: "Resources" }, { label: resource.title }]} />
          <p className="t-kicker mt-12 text-gold">{resource.type}</p>
          <h1 className="t-display mt-4 max-w-[16ch]"><Lines lines={[resource.title]} /></h1>
          <p className="t-lead mt-6 max-w-2xl">{resource.description}</p>
          {resource.status === "sourced" && <p className="t-caption mt-6 inline-block border border-parchment/60 px-3 py-1.5">Prepared from published sources · awaiting Project 2029 approval</p>}
        </div>
      </header>

      <div className="wrap section grid gap-14 lg:grid-cols-12">
        <article id="article" className="prose-civic lg:col-span-7">
          {resource.sections.map((s) => (
            <section key={s.heading} className="first:[&>h2]:mt-0">
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p} className="mt-4 text-lg">{p}</p>)}
              {s.points && <ul className="mt-4 text-lg">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </section>
          ))}
          <div className="border-t-2 border-navy pt-6">
            {resource.sources.map((id) => <SourceLine key={id} source={id} className="mt-2 text-stone" />)}
          </div>
        </article>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-24 lg:space-y-10">
            <div><DownloadButton href={`/downloads/${resource.slug}.pdf`} size={fileSize(`downloads/${resource.slug}.pdf`)} /></div>
            <div className="text-navy"><Share title={resource.title} path={`/resources/${resource.slug}`} url={SITE_URL} /></div>
            <div>
              <h2 className="t-kicker">Keep reading</h2>
              <ul className="mt-3 border-t-2 border-navy">
                {others.map((r) => (
                  <li key={r.slug} className="border-b border-navy/30">
                    <Link href={`/resources/${r.slug}`} className="flex min-h-14 items-center justify-between gap-3 py-2 font-semibold text-navy hover:underline">{r.title}<ArrowRight aria-hidden="true" size={16} className="flex-none" /></Link>
                  </li>
                ))}
              </ul>
              <Link href="/resources" className="link-arrow mt-4 text-navy"><ArrowLeft aria-hidden="true" size={16} /> All resources</Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
