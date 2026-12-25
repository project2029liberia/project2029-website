import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BigList } from "@/components/big-list";
import { ChairImage } from "@/components/chairs";
import { Breadcrumbs, Stage } from "@/components/page-opening";
import { ResourceSpine, shelf } from "@/components/resource-spine";
import { chairsFor, getPillar, pillars, toneClass } from "@/content/pillars";
import { getResource, resources } from "@/content/resources";
import { fileSize } from "@/lib/files";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => pillars.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/pillars/[slug]">): Promise<Metadata> {
  const p = getPillar((await params).slug);
  return p ? pageMeta(p.title, `${p.idea} ${p.detail}`, `/pillars/${p.slug}`) : {};
}

export default async function PillarPage({ params }: PageProps<"/pillars/[slug]">) {
  const pillar = getPillar((await params).slug);
  if (!pillar) notFound();
  const next = pillars[(pillars.indexOf(pillar) + 1) % pillars.length]!;
  const chairs = chairsFor(pillar);

  return (
    <>
      <Stage tone={pillar.tone} form={chairs.form} label={chairs.label} seatTag={pillar.slug === "identify" ? "up" : undefined} title={pillar.title} lead={pillar.idea}
        before={<Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/pillars", label: "Our Pillars" }, { label: pillar.title }]} />} />

      <nav aria-label="The five pillars">
        <ol className="grid grid-cols-[repeat(5,minmax(8.25rem,1fr))] overflow-x-auto">
          {pillars.map((p, i) => (
            <li key={p.slug} className={toneClass[p.tone]}>
              <Link href={`/pillars/${p.slug}`} aria-current={p === pillar ? "page" : undefined}
                className="grid h-full gap-2.5 border-t-[10px] border-transparent p-4 -outline-offset-8 hover:border-current aria-[current=page]:border-gold">
                <ChairImage form={chairsFor(p).form} tone={p.tone} className="mx-auto h-24 w-auto md:h-32" />
                <span className="font-shout text-[clamp(1.1rem,2vw,1.9rem)] uppercase leading-none">{i + 1} {p.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <section aria-label="What this pillar does" className="wrap section grid justify-items-start gap-6">
        <p className="max-w-[26em] font-statement text-[clamp(1.5rem,3vw,2.75rem)] font-black leading-[1.2] text-navy">{pillar.detail}</p>
        <Link href="/pillars" className="link-arrow text-navy">All five pillars</Link>
      </section>

      <BigList id="actions-h" title="Key activities" items={pillar.activities} tone={pillar.tone === "parchment" ? toneClass.navy : toneClass[pillar.tone]} action={{ href: "/get-involved", label: "Get Involved" }} />

      <section aria-labelledby="resources-h" className="bg-white">
        <div className="wrap section">
          <h2 id="resources-h" className="t-display text-navy">Read more</h2>
          <ul className={`mt-9 ${shelf}`}>
            {pillar.resources.map((slug) => {
              const r = getResource(slug)!;
              return <li key={slug} className="xl:col-span-2"><ResourceSpine resource={r} index={resources.indexOf(r)} size={fileSize(`downloads/${slug}.pdf`)} /></li>;
            })}
          </ul>
        </div>
      </section>

      <Link href={`/pillars/${next.slug}`} className={`group block -outline-offset-8 ${toneClass[next.tone]}`}>
        <span className="wrap block py-12">
          <span className="t-lead block">Next</span>
          <span className="block font-shout text-[clamp(4.75rem,19vw,20rem)] uppercase leading-[0.98] group-hover:underline group-hover:decoration-gold group-hover:decoration-[0.06em] group-hover:underline-offset-[0.08em]">{next.title}</span>
        </span>
      </Link>
    </>
  );
}
