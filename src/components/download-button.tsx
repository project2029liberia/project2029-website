"use client";

import { Check, Download } from "lucide-react";
import { useState } from "react";

export function DownloadButton({ href, size }: { href: string; size: string }) {
  const [done, setDone] = useState(false);
  return (
    <div>
      <a href={href} download className="btn btn-red" onClick={() => setDone(true)}>
        {done ? <Check aria-hidden="true" size={18} /> : <Download aria-hidden="true" size={18} />} Download PDF, {size}
      </a>
      <p role="status" className="t-caption mt-1 empty:hidden">{done ? "Download started. Check your downloads folder." : ""}</p>
    </div>
  );
}
