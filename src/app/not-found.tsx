import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="tone tone-red on-dark">
    <div className="wrap section">
      <p className="t-number">404</p>
      <h1 className="t-poster mt-4">We lost the baton.</h1>
      <p className="t-lead mt-5">We could not find that page.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/" className="btn btn-tone">Go home <ArrowRight aria-hidden="true" size={16} /></Link>
        <Link href="/resources" className="btn">Browse resources</Link>
      </div>
    </div>
    </div>
  );
}
