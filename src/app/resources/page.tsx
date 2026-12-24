import type { Metadata } from "next";
import { BillStepper } from "@/components/bill-stepper";
import { Art } from "@/components/art";
import { Lines } from "@/components/page-opening";
import { ResourceLibrary } from "@/components/resource-library";
import { illustrations } from "@/content/illustrations";
import { resources } from "@/content/resources";
import { fileSize } from "@/lib/files";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Resources", "Plain-language civic guides, legislative explainers and fact sheets about Liberia's Legislature, with sources.", "/resources");

export default function Resources() {
  return (
    <>
      <header className="on-dark bg-blue text-parchment">
        <div className="wrap grid items-end gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="t-kicker">Resources</p>
            <h1 className="t-display mt-5"><Lines lines={["Read it.", "Then ask."]} /></h1>
            <p className="t-lead rise mt-6 max-w-lg" style={{ "--d": "0.25s" } as React.CSSProperties}>Plain-language guides to how Liberia&apos;s Legislature works. Small files, sources on every one.</p>
          </div>
          <Art art={illustrations.studyCircle} priority tone="light" sizes="(min-width: 64rem) 45vw, 100vw" className="lg:col-span-6" />
        </div>
      </header>

      <section aria-labelledby="library-h" className="grain">
        <div className="wrap section">
          <h2 id="library-h" className="t-title mb-8 text-navy">The library</h2>
          <ResourceLibrary items={resources.map((r) => ({ ...r, size: fileSize(`downloads/${r.slug}.pdf`) }))} />
        </div>
      </section>

      <section aria-labelledby="bill-h" className="bg-white">
        <div className="wrap section">
          <h2 id="bill-h" data-reveal="up" className="t-display mb-10 text-navy">How a bill becomes law</h2>
          <BillStepper />
        </div>
      </section>
    </>
  );
}
