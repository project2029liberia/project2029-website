import { ChevronRight } from "lucide-react";
import Link from "next/link";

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

/** Every inner page opens the same way: a large title on the left, the point of the page set off to the right. */
export function PageHead({ crumbs, kicker, title, lead, children, figure }: {
  crumbs?: { href?: string; label: string }[]; kicker?: string; title: React.ReactNode[];
  lead?: React.ReactNode; children?: React.ReactNode; figure?: React.ReactNode;
}) {
  const words = (
    <>
      {kicker && <p className="t-kicker text-red">{kicker}</p>}
      <h1 className="t-display mt-4 text-navy"><Lines lines={title} /></h1>
    </>
  );
  const rest = (lead || children) && (
    <div className="rise space-y-6" style={{ "--d": "0.2s" } as React.CSSProperties}>
      {lead && <p className="t-lead max-w-[38ch]">{lead}</p>}
      {children}
    </div>
  );
  return (
    <header className="border-b border-navy">
      <div className="wrap pb-12 pt-8 lg:pb-16">
        {crumbs && <div className="mb-8 text-navy"><Breadcrumbs items={crumbs} /></div>}
        {figure ? (
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7"><div>{words}</div>{rest}</div>
            <div className="lg:col-span-5">{figure}</div>
          </div>
        ) : (
          <div className="grid items-end gap-8 pt-4 lg:grid-cols-12 lg:pt-10">
            <div className="lg:col-span-7">{words}</div>
            <div className="lg:col-span-4 lg:col-start-9">{rest}</div>
          </div>
        )}
      </div>
    </header>
  );
}
