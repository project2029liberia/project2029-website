import type { Metadata } from "next";
import Image from "next/image";
import { BillStepper } from "@/components/bill-stepper";
import { PageHead } from "@/components/page-opening";
import { ResourceLibrary } from "@/components/resource-library";
import { illustrations } from "@/content/illustrations";
import { resources } from "@/content/resources";
import { fileSize } from "@/lib/files";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Resources", "Plain-language civic guides, legislative explainers and fact sheets about Liberia's Legislature, with sources.", "/resources");

export default function Resources() {
  return (
    <>
      <PageHead tone="blue" kicker="Resources" title={["Read it.", "Then ask."]} lead="Plain-language guides to how Liberia's Legislature works. Small files, sources on every one."
        figure={<div className="pasted mx-auto max-w-sm"><Image src={illustrations.studyCircle.src} alt={illustrations.studyCircle.alt} priority sizes="22rem" className="h-auto w-full" /></div>} />

      <section aria-labelledby="library-h">
        <div className="wrap section">
          <h2 id="library-h" className="t-title mb-8 text-navy">The library</h2>
          <ResourceLibrary items={resources.map((r) => ({ ...r, size: fileSize(`downloads/${r.slug}.pdf`) }))} />
        </div>
      </section>

      <section aria-labelledby="bill-h" className="border-t border-navy">
        <div className="wrap section">
          <h2 id="bill-h" data-reveal="up" className="t-display mb-10 text-navy">How a bill becomes law</h2>
          <BillStepper />
        </div>
      </section>
    </>
  );
}
