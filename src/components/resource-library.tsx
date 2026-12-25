"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { resourceTypes, type Resource } from "@/content/resources";
import { ResourceSpine, shelf } from "./resource-spine";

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
        <div className="mt-4 border-4 border-dashed border-stone p-10 text-center">
          <p className="t-statement text-navy">Nothing matches that yet.</p>
          <button type="button" className="btn btn-navy mt-5" onClick={() => { setType("All"); setQuery(""); }}>Clear filters</button>
        </div>
      ) : (
        <ul className={`mt-5 ${shelf}`}>
          {shown.map((r) => <li key={r.slug}><ResourceSpine resource={r} index={items.indexOf(r)} size={r.size} /></li>)}
        </ul>
      )}
    </div>
  );
}
