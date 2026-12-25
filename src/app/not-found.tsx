import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grain wrap section">
      <p className="t-number text-red">404</p>
      <h1 className="t-display mt-4 text-navy">This seat is empty.</h1>
      <p className="t-lead mt-5">We could not find that page.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/" className="btn btn-red">Go home <ArrowRight aria-hidden="true" size={16} /></Link>
        <Link href="/resources" className="btn text-navy">Browse resources</Link>
      </div>
    </div>
  );
}
