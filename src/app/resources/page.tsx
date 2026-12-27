import type { Metadata } from "next";
import { BillStepper } from "@/components/bill-stepper";
import { Art } from "@/components/art";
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
      <PageHead kicker="Resources" title={["Read it.", "Then ask."]} lead="Plain-language guides to how Liberia's Legislature works. Small files, sources on every one."
        figure={<Art art={illustrations.studyCircle} priority sizes="(min-width: 64rem) 40vw, 100vw" />} />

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
