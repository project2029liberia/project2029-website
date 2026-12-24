import { sources, type SourceId } from "@/content/sources";
import { Star } from "./brand";

export function SourceLine({ source, locator, className = "" }: { source: SourceId; locator?: string; className?: string }) {
  const s = sources[source];
  return (
    <p className={`t-caption flex items-start gap-2 ${className}`}>
      <Star className="mt-[0.2em] size-3 flex-none" />
      <span>
        Source:{" "}
        <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {s.publisher}, {s.year}<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {locator ? ` · ${locator}` : ""}
      </span>
    </p>
  );
}
