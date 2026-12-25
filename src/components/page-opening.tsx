import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { PillarTone } from "@/content/pillars";
import { toneClass } from "@/content/pillars";
import type { Form, Tone } from "@/lib/chairs";
import { ChairStage } from "./chairs";

export const fieldClass: Record<Tone, string> = { ...(toneClass satisfies Record<PillarTone, string>), ink: "bg-ink text-parchment on-dark" };

interface StageProps {
  tone: Tone; form: Form;
  /** What the chairs show, for people who cannot see them. */
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** Beside the chairs, above and below them, or inside the ring they make. */
  layout?: "side" | "wide" | "inside";
  seatTag?: "left" | "up" | "below";
  before?: React.ReactNode;
  /** Long titles need a smaller size. */
  long?: boolean;
  children?: React.ReactNode;
}

/** A page's opening: its headline and the seventy-three chairs in this page's formation. */
export function Stage({ tone, form, label, title, lead, layout = "side", seatTag, before, long, children }: StageProps) {
  const heading = <h1 className={long ? "t-display" : "t-shout"}>{title}</h1>;
  const chairs = <div className="slot"><ChairStage inline form={form} tone={tone} label={label} seatTag={seatTag} /></div>;
  return (
    <header className={`stage stage-${layout} ${fieldClass[tone]}`}>
      {layout === "wide" ? (
        <>
          <div className="stage-text">{before}{heading}</div>
          {chairs}
          <div className="stage-foot"><p className="t-lead">{lead}</p>{children && <div className="flex flex-wrap gap-3.5">{children}</div>}</div>
        </>
      ) : (
        <>
          {layout === "inside" && chairs}
          <div className="stage-text">{before}{heading}{lead && <p className="t-lead">{lead}</p>}{children}</div>
          {layout === "side" && chairs}
        </>
      )}
      <small className="stage-note">Illustration</small>
    </header>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="t-caption flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <ChevronRight aria-hidden="true" size={14} />}
            {item.href ? <Link href={item.href} className="inline-flex min-h-8 items-center underline underline-offset-4">{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
