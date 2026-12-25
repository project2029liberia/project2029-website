import Link from "next/link";

/** Short statements set large, each ruled off in gold. */
export function BigList({ id, title, items, tone, action }: { id: string; title: string; items: readonly string[]; tone: string; action?: { href: string; label: string } }) {
  return (
    <section aria-labelledby={id} className={tone}>
      <div className="wrap section grid justify-items-start gap-9">
        <h2 id={id} className="t-display">{title}</h2>
        <ul className="flex max-w-[74rem] flex-wrap gap-x-11 gap-y-4 font-statement text-[clamp(1.5rem,3.3vw,3.25rem)] font-black leading-[1.1]">
          {items.map((t) => <li key={t} className="grow border-b-[5px] border-gold pb-2.5">{t}</li>)}
        </ul>
        {action && <Link href={action.href} className="btn btn-parchment">{action.label}</Link>}
      </div>
    </section>
  );
}
