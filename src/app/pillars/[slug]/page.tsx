import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-opening";
import { illustrations } from "@/content/illustrations";
import { getPillar, pillars } from "@/content/pillars";
import { getResource } from "@/content/resources";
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
  const i = pillars.indexOf(pillar);
  const next = pillars[(i + 1) % pillars.length]!;
  const art = illustrations[pillar.art];

  return (
    <>
      <PageHead tone={pillar.tone} crumbs={[{ href: "/", label: "Home" }, { href: "/pillars", label: "Our Pillars" }, { label: pillar.title }]}
        kicker={`Pillar ${pillar.number}`} title={[pillar.title]} lead={pillar.idea}
        figure={<div className="pasted mx-auto max-w-sm"><Image src={art.src} alt={art.alt} priority sizes="22rem" className="h-auto w-full" /></div>} />

      <div className="wrap section grid gap-14 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <p data-reveal="up" className="t-statement text-navy">{pillar.detail}</p>
        </div>
        <section aria-labelledby="actions-h" className="self-start border-t-4 border-red pt-6 lg:col-span-4 lg:col-start-9">
          <h2 id="actions-h" className="t-subhead text-navy">Key activities</h2>
          <ul className="mt-5 space-y-4">
            {pillar.activities.map((a) => <li key={a} className="flex gap-3"><Check aria-hidden="true" className="mt-1 flex-none text-red" size={20} />{a}</li>)}
          </ul>
          <Link href="/get-involved" className="btn btn-red mt-7 w-full">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
        </section>
      </div>

      <section aria-labelledby="resources-h" className="wrap pb-[clamp(4rem,9vw,8.5rem)]">
        <h2 id="resources-h" className="t-title text-navy">Read more</h2>
        <ul className="mt-8 border-t border-navy">
          {pillar.resources.map((slug) => {
            const r = getResource(slug)!;
            return (
              <li key={slug} className="border-b border-navy">
                <Link href={`/resources/${r.slug}`} className="group flex items-center justify-between gap-6 py-6">
                  <span><span className="t-kicker block text-red">{r.type}</span><span className="t-statement text-navy">{r.title}</span></span>
                  <ArrowRight aria-hidden="true" className="flex-none text-red transition-transform group-hover:translate-x-1.5" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="related-h" className="border-t border-navy">
        <div className="wrap section">
          <h2 id="related-h" className="t-title text-navy">Related pillars</h2>
          <ul className="mt-8 border-t border-navy">
            {pillar.related.map((slug) => {
              const p = getPillar(slug)!;
              return (
                <li key={slug} className="border-b border-navy">
                  <Link href={`/pillars/${p.slug}`} className="group grid grid-cols-[4rem_1fr_auto] items-center gap-4 py-5 text-navy">
                    <span className="font-shout text-4xl text-red">{p.number}</span>
                    <span className="font-shout text-3xl uppercase leading-none">{p.title}</span>
                    <ArrowRight aria-hidden="true" className="text-red transition-transform group-hover:translate-x-1.5" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-10 flex flex-wrap justify-between gap-4 text-navy">
            <Link href="/pillars" className="link-arrow"><ArrowLeft aria-hidden="true" size={16} /> All five pillars</Link>
            <Link href={`/pillars/${next.slug}`} className="link-arrow">Next: {next.title} <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
