import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadButton } from "@/components/download-button";
import { Breadcrumbs, Stage } from "@/components/page-opening";
import { ReadingProgress } from "@/components/reading-progress";
import { ResourceSpine, shelf } from "@/components/resource-spine";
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
  const size = fileSize(`downloads/${resource.slug}.pdf`);
  const others = resources.filter((r) => r !== resource);
  return (
    <>
      <ReadingProgress target="article" />
      <Stage long tone="parchment" form="book" label="Seventy-three chairs in the shape of an open book. The gold chair sits at its corner." title={resource.title} lead={resource.description}
        before={<Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/resources", label: "Resources" }, { label: resource.title }]} />}>
        <DownloadButton href={`/downloads/${resource.slug}.pdf`} size={size} />
        <p>{resource.type}{resource.status === "sourced" && ". Prepared from published sources. Awaiting Project 2029 approval."}</p>
      </Stage>

      <div className="bg-white">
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
          <div className="lg:sticky lg:top-28">
            <div className="text-navy"><Share title={resource.title} path={`/resources/${resource.slug}`} url={SITE_URL} /></div>
          </div>
        </aside>
      </div>
      </div>

      <section aria-labelledby="more-h" className="wrap section">
        <h2 id="more-h" className="t-display text-navy">Keep reading</h2>
        <ul className={`mt-9 ${shelf}`}>
          {others.map((r) => <li key={r.slug}><ResourceSpine resource={r} index={resources.indexOf(r)} size={fileSize(`downloads/${r.slug}.pdf`)} /></li>)}
        </ul>
        <Link href="/resources" className="btn mt-9 text-navy">All resources</Link>
      </section>
    </>
  );
}
