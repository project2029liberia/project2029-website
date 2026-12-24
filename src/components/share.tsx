"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const noop = () => () => {};

export function Share({ title, path, url }: { title: string; path: string; url: string }) {
  const [status, setStatus] = useState("");
  const canShare = useSyncExternalStore(noop, () => "share" in navigator, () => false);
  const full = `${url}${path}`;
  const u = encodeURIComponent(full);
  const links = [
    ["WhatsApp", `https://wa.me/?text=${encodeURIComponent(`${title} ${full}`)}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ] as const;

  async function copy() {
    const current = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(current);
      setStatus("Link copied.");
    } catch {
      setStatus(`Copy this link: ${current}`);
    }
  }

  return (
    <div className="no-print">
      <h2 className="t-kicker">Share</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {canShare && (
          <li><button type="button" className="chip" onClick={() => navigator.share({ title, url: `${window.location.origin}${path}` }).catch(() => {})}><Share2 aria-hidden="true" size={16} /> Share…</button></li>
        )}
        {links.map(([name, href]) => (
          <li key={name}><a className="chip" href={href} target="_blank" rel="noopener noreferrer">{name}<span className="sr-only"> (opens in a new tab)</span></a></li>
        ))}
        <li>
          <button type="button" className="chip" onClick={copy}>
            {status === "Link copied." ? <Check aria-hidden="true" size={16} /> : <Link2 aria-hidden="true" size={16} />} Copy link
          </button>
        </li>
      </ul>
      <p role="status" className="t-caption mt-2 min-h-5 break-all">{status}</p>
    </div>
  );
}
