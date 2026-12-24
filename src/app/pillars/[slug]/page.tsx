import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art, SeatField } from "@/components/art";
import { FactCards } from "@/components/fact-cards";
import { Breadcrumbs, Lines } from "@/components/page-opening";
import { SourceLine } from "@/components/source-line";
import { facts } from "@/content/facts";
import { illustrations } from "@/content/illustrations";
import { getPillar, pillars, toneClass } from "@/content/pillars";
import { getResource } from "@/content/resources";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => pillars.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/pillars/[slug]">): Promise<Metadata> {
  const p = getPillar((await params).slug);
  return p ? pageMeta(p.title, `${p.idea} ${p.question}`, `/pillars/${p.slug}`) : {};
}

export default async function PillarPage({ params }: PageProps<"/pillars/[slug]">) {
  const pillar = getPillar((await params).slug);
  if (!pillar) notFound();
  const i = pillars.indexOf(pillar);
  const next = pillars[(i + 1) % pillars.length]!;
  const art = pillar.art === "figure" || pillar.art === "seats" ? null : illustrations[pillar.art];
  const onDark = pillar.tone !== "parchment";

  return (
    <>
      <header className={`${toneClass[pillar.tone]} ${onDark ? "" : "grain"}`}>
        <div className="wrap py-10">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/pillars", label: "Our Pillars" }, { label: pillar.title }]} />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p aria-hidden="true" className="t-number rise">{pillar.number}</p>
              <h1 className="t-display mt-4"><Lines lines={[pillar.title]} /></h1>
              <p className="t-statement rise mt-6" style={{ "--d": "0.2s" } as React.CSSProperties}>{pillar.idea}</p>
            </div>
            <div className="lg:col-span-6">
              {art ? (
                <Art art={art} priority tone={onDark ? "light" : "dark"} sizes="(min-width: 64rem) 45vw, 70vw"
                  className="mx-auto max-w-2xl" imgClassName={`max-h-[22rem] object-contain lg:max-h-[34rem] ${pillar.art === "raisedHands" ? "brightness-0 invert" : ""}`} />
              ) : (
                <SeatField className="w-full" />
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="wrap section grid gap-14 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {pillar.explanation.map((p, n) => <p key={p} data-reveal="up" className={n === 0 ? "t-statement text-navy" : "t-lead"}>{p}</p>)}
          {pillar.slug === "politics-is-personal" && <SourceLine source="constitution" locator="Article 34(d)" className="text-stone" />}
        </div>
        <section aria-labelledby="actions-h" className="self-start border-t-8 border-red bg-white p-8 lg:col-span-4 lg:col-start-9">
          <h2 id="actions-h" className="t-subhead text-navy">What you can do now</h2>
          <ul className="mt-5 space-y-4">
            {pillar.actions.map((a) => <li key={a} className="flex gap-3"><Check aria-hidden="true" className="mt-1 flex-none text-red" size={20} />{a}</li>)}
          </ul>
          <Link href="/get-involved" className="btn btn-red mt-7 w-full">Get Involved <ArrowRight aria-hidden="true" size={16} /></Link>
        </section>
      </div>

      {pillar.slug === "did-you-know" && (
        <>
          <section aria-label="Sourced figures" className="bg-white">
            <ul className="wrap section grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((f) => (
                <li key={f.id} className="border-t-4 border-navy pt-4">
                  <p className="font-shout text-8xl leading-none text-red">{f.figure}</p>
                  <p className="t-subhead mt-3 text-navy">{f.label}</p>
                  <SourceLine source={f.source} locator={f.locator} className="mt-3 text-stone" />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="swap-h" className="grain">
            <div className="wrap section grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <FactCards facts={facts} />
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <h2 id="swap-h" className="t-title text-navy">Pass it on.</h2>
                <p className="t-lead mt-5">Drag the top card aside, or click it, to shuffle to the next fact. Each one names its source, so you can check it before you share it.</p>
                <Link href="/resources" className="link-arrow mt-6 text-navy">Explore the resources <ArrowRight aria-hidden="true" size={16} /></Link>
              </div>
            </div>
          </section>
        </>
      )}

      <section aria-labelledby="resources-h" className={`wrap pb-[clamp(4rem,9vw,8.5rem)] ${pillar.slug === "did-you-know" ? "pt-[clamp(4rem,9vw,8.5rem)]" : ""}`}>
        <h2 id="resources-h" className="t-title text-navy">Read more</h2>
        <ul className="mt-8 border-t-2 border-navy">
          {pillar.resources.map((slug) => {
            const r = getResource(slug)!;
            return (
              <li key={slug} className="border-b-2 border-navy">
                <Link href={`/resources/${r.slug}`} className="group flex items-center justify-between gap-6 py-6">
                  <span><span className="t-kicker block text-red">{r.type}</span><span className="t-statement text-navy">{r.title}</span></span>
                  <ArrowRight aria-hidden="true" className="flex-none text-red transition-transform group-hover:translate-x-1.5" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="related-h" className="bg-white">
        <div className="wrap section">
          <h2 id="related-h" className="t-title text-navy">Related pillars</h2>
          <ul className="mt-8 grid gap-2 md:grid-cols-3">
            {pillar.related.map((slug) => {
              const p = getPillar(slug)!;
              return (
                <li key={slug}>
                  <Link href={`/pillars/${p.slug}`} className={`group flex h-full min-h-56 flex-col justify-between border-2 border-navy p-6 ${toneClass[p.tone]}`}>
                    <span className="font-shout text-6xl">{p.number}</span>
                    <span className="mt-6 flex items-end justify-between gap-3"><span className="font-shout text-3xl uppercase leading-none">{p.title}</span><ArrowRight aria-hidden="true" className="flex-none transition-transform group-hover:translate-x-1.5" /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-10 flex flex-wrap justify-between gap-4 text-navy">
            <Link href="/pillars" className="link-arrow"><ArrowLeft aria-hidden="true" size={16} /> All seven pillars</Link>
            <Link href={`/pillars/${next.slug}`} className="link-arrow">Next: {next.title} <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
