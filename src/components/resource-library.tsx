"use client";

import { ArrowRight, Download, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { resourceTypes, type Resource } from "@/content/resources";

export function ResourceLibrary({ items }: { items: (Resource & { size: string })[] }) {
  const [type, setType] = useState("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (r) => (type === "All" || r.type === type) && (!q || [r.title, r.description, r.type, ...r.sections.map((s) => s.heading)].join(" ").toLowerCase().includes(q)),
  );
  const used = resourceTypes.filter((t) => items.some((r) => r.type === t));

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2 text-navy">
          {["All", ...used].map((t) => (
            <button key={t} type="button" className="chip" aria-pressed={type === t} onClick={() => setType(t)}>{t}</button>
          ))}
        </div>
        <div className="w-full lg:max-w-sm">
          <label htmlFor="resource-search" className="t-kicker block pb-2">Search the library</label>
          <div className="relative">
            <Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" size={18} />
            <input id="resource-search" type="search" className="field !pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>
      </div>
      <p role="status" className="t-caption mt-6 text-stone">{shown.length} {shown.length === 1 ? "resource" : "resources"}</p>

      {shown.length === 0 ? (
        <div className="mt-4 border-2 border-dashed border-stone p-10 text-center">
          <p className="t-statement text-navy">Nothing matches that yet.</p>
          <button type="button" className="btn btn-navy mt-5" onClick={() => { setType("All"); setQuery(""); }}>Clear filters</button>
        </div>
      ) : (
        <ul className="mt-4 border-t-2 border-navy">
          {shown.map((r) => (
            <li key={r.slug} className="group grid gap-6 border-b-2 border-navy py-8 md:grid-cols-[9rem_1fr_auto] md:items-center">
              {/* Document preview */}
              <div aria-hidden="true" className="hidden aspect-[3/4] w-36 flex-col bg-white p-3 shadow-[6px_6px_0_var(--color-navy)] transition-transform duration-300 group-hover:-translate-y-1 md:flex">
                <span className="h-2 w-10 bg-red" />
                <span className="mt-3 font-shout text-lg uppercase leading-none text-navy">{r.title}</span>
                <span className="mt-auto space-y-1.5">{[0, 1, 2, 3].map((n) => <span key={n} className="block h-1 bg-stone/30" />)}</span>
              </div>
              <div>
                <p className="t-kicker text-red">{r.type}</p>
                <h3 className="t-statement mt-2 text-navy"><Link href={`/resources/${r.slug}`} className="hover:underline">{r.title}</Link></h3>
                <p className="mt-2 max-w-[60ch]">{r.description}</p>
              </div>
              <div className="flex flex-col items-start gap-1">
                <Link href={`/resources/${r.slug}`} className="link-arrow text-navy">Read online<span className="sr-only">: {r.title}</span> <ArrowRight aria-hidden="true" size={16} /></Link>
                <a href={`/downloads/${r.slug}.pdf`} download className="link-arrow text-navy">
                  <Download aria-hidden="true" size={16} /> PDF · {r.size}<span className="sr-only">: download {r.title}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
