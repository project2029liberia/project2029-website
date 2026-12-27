import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { toneClass } from "@/content/pillars";

export function Lines({ lines }: { lines: React.ReactNode[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="line-mask"><span style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>{line}{i < lines.length - 1 ? " " : ""}</span></span>
      ))}
    </>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="t-caption flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <ChevronRight aria-hidden="true" size={14} />}
            {item.href ? <Link href={item.href} className="inline-flex min-h-11 items-center underline underline-offset-4">{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Every inner page opens on a full field of colour, with the title as large as it can go. */
export function PageHead({ tone = "navy", crumbs, kicker, title, lead, children, figure }: {
  tone?: keyof typeof toneClass; crumbs?: { href?: string; label: string }[]; kicker?: string; title: React.ReactNode[];
  lead?: React.ReactNode; children?: React.ReactNode; figure?: React.ReactNode;
}) {
  const long = title.reduce<number>((n, line) => n + (typeof line === "string" ? line.length : 6), 0) > 16;
  return (
    <header className={toneClass[tone]}>
      <div className="wrap pb-14 pt-8 lg:pb-20">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="grid items-center gap-12 pt-8 lg:grid-cols-12">
          <div className={figure ? "lg:col-span-8" : "lg:col-span-12"}>
            {kicker && <p className="t-kicker tone-accent">{kicker}</p>}
            <h1 className={`mt-4 ${long ? "t-display" : "t-poster"}`}><Lines lines={title} /></h1>
            {(lead || children) && (
              <div className="rise mt-8 flex flex-col items-start gap-6 border-t-4 border-current pt-6" style={{ "--d": "0.2s" } as React.CSSProperties}>
                {lead && <p className="t-statement max-w-[34ch]">{lead}</p>}
                {children}
              </div>
            )}
          </div>
          {figure && <div className="lg:col-span-4">{figure}</div>}
        </div>
      </div>
    </header>
  );
}
