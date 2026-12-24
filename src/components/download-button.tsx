"use client";

import { Check, Download } from "lucide-react";
import { useState } from "react";

export function DownloadButton({ href, size }: { href: string; size: string }) {
  const [done, setDone] = useState(false);
  return (
    <>
      <a href={href} download className="btn btn-navy" onClick={() => setDone(true)}>
        {done ? <Check aria-hidden="true" size={18} /> : <Download aria-hidden="true" size={18} />} Download PDF · {size}
      </a>
      <p role="status" className="t-caption mt-2 min-h-5">{done ? "Download started. Check your downloads folder." : ""}</p>
    </>
  );
}
