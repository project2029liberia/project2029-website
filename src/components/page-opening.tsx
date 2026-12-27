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
