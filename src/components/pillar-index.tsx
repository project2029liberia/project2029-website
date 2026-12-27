import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { illustrations } from "@/content/illustrations";
import { pillars, toneClass } from "@/content/pillars";

/** The five pillars as five bands of colour, one link each. */
export function PillarIndex() {
  return (
    <ol>
      {pillars.map((p) => (
        <li key={p.slug} className={toneClass[p.tone]}>
          <Link href={`/pillars/${p.slug}`} className="group wrap grid grid-cols-[1fr_auto] items-center gap-x-8 py-8 md:grid-cols-[10rem_1fr_9rem_auto]">
            <span className="tone-accent col-span-2 font-shout text-6xl leading-none md:col-span-1 md:text-8xl">{p.number}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-3 group-focus-visible:translate-x-3">
              <span className="block font-shout text-[clamp(3.25rem,10vw,9rem)] uppercase leading-[0.95]">{p.title}</span>
              <span className="t-lead mt-2 block max-w-[40ch]">{p.idea}</span>
            </span>
            <span className="relative hidden aspect-square -rotate-3 bg-parchment p-2 transition-transform duration-300 group-hover:rotate-3 md:block">
              <Image src={illustrations[p.art].src} alt="" fill sizes="9rem" className="object-contain p-2" />
            </span>
            <ArrowRight aria-hidden="true" size={40} className="flex-none" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
