"use client";

import { Check, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";

/** For visitors with no email app set up, where the mailto link does nothing. */
export function ContactOptions({ email }: { email: string }) {
  const [status, setStatus] = useState<"" | "copied" | "blocked">("");
  const item = "inline-flex min-h-11 items-center gap-2 font-semibold underline";

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("blocked");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-x-6">
        <a className={item} href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`} target="_blank" rel="noopener noreferrer">
          <ExternalLink aria-hidden="true" size={16} /> Write in Gmail<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <button type="button" className={item} onClick={copy}>
          {status === "copied" ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />} Copy address
        </button>
      </div>
      <p role="status" className="t-caption min-h-5">
        {status === "copied" ? "Address copied." : status === "blocked" ? "Your browser blocked copying. Select the address and copy it yourself." : ""}
      </p>
    </div>
  );
}
