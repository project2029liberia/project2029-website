"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="wrap section">
      <h1 className="t-display text-navy">Something broke.</h1>
      <p className="t-lead mt-5">That is on us. Try again.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <button type="button" className="btn btn-red" onClick={reset}>Try again</button>
        <Link href="/" className="btn text-navy">Go home</Link>
      </div>
    </div>
  );
}
