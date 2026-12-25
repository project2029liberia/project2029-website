import Link from "next/link";
import type { Resource } from "@/content/resources";

const covers = ["bg-blue text-parchment min-h-[20.5rem]", "bg-green text-white min-h-[23.5rem]", "bg-red text-white min-h-[22rem]", "bg-navy text-parchment min-h-[21rem]"];

/** A guide standing on a shelf. Its colour stays the same wherever it appears. */
export function ResourceSpine({ resource: r, index, size }: { resource: Resource; index: number; size: string }) {
  return (
    <article className={`on-dark flex h-full flex-col border-l-[1rem] ${index % 4 === 3 ? "border-red" : "border-navy"} p-6 transition-[translate] duration-200 focus-within:-translate-y-2 hover:-translate-y-2 ${covers[index % 4]}`}>
      <p className="font-semibold">{r.type}</p>
      <h3 className="my-3 font-shout text-[clamp(1.9rem,2.7vw,2.6rem)] uppercase leading-[1.04]"><Link href={`/resources/${r.slug}`} className="hover:underline hover:decoration-4 hover:underline-offset-4">{r.title}</Link></h3>
      <p>{r.description}</p>
      <div className="mt-auto flex flex-wrap gap-x-6 pt-4">
        <Link href={`/resources/${r.slug}`} className="link-arrow !text-base">Read online<span className="sr-only">: {r.title}</span></Link>
        <a href={`/downloads/${r.slug}.pdf`} download className="link-arrow !text-base">PDF, {size}<span className="sr-only">: download {r.title}</span></a>
      </div>
    </article>
  );
}

export const shelf = "grid items-end gap-5 sm:grid-cols-2 xl:grid-cols-4";
