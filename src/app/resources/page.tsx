import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { BillStepper } from "@/components/bill-stepper";
import { Stage } from "@/components/page-opening";
import { ResourceLibrary } from "@/components/resource-library";
import { illustrations } from "@/content/illustrations";
import { resources } from "@/content/resources";
import { fileSize } from "@/lib/files";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Resources", "Plain-language civic guides, legislative explainers and fact sheets about Liberia's Legislature, with sources.", "/resources");

export default function Resources() {
  return (
    <>
      <Stage tone="green" form="book" label="Seventy-three chairs in the shape of an open book. The gold chair sits at its corner." title="Read it. Then ask."
        lead="Plain-language guides to how Liberia's Legislature works. Small files, sources on every one." />

      <section aria-labelledby="library-h" className="wrap section">
        <h2 id="library-h" className="t-display mb-7 text-navy">The library</h2>
        <ResourceLibrary items={resources.map((r) => ({ ...r, size: fileSize(`downloads/${r.slug}.pdf`) }))} />
      </section>

      <section aria-labelledby="bill-h" className="on-dark bg-navy text-parchment">
        <div className="wrap section">
          <h2 id="bill-h" className="t-display mb-10">How a bill becomes law</h2>
          <BillStepper />
        </div>
      </section>

      <section aria-labelledby="together-h" className="on-dark bg-red text-white">
        <div className="wrap grid items-end gap-x-[clamp(2rem,6vw,6rem)] gap-y-12 pt-[clamp(4.5rem,10vw,9.5rem)] md:grid-cols-2">
          <div className="grid justify-items-start gap-6 self-center md:pb-[clamp(4.5rem,10vw,9.5rem)]">
            <h2 id="together-h" className="t-shout">Read it together</h2>
            <Link href="/get-involved" className="btn btn-parchment">Get Involved</Link>
          </div>
          <Art art={illustrations.studyCircle} tone="light" sizes="(min-width: 48rem) 44vw, 90vw" className="pb-4" />
        </div>
      </section>
    </>
  );
}
