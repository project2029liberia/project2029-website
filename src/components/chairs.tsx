import Link from "next/link";
import type { CSSProperties } from "react";
import { chairMarkup } from "@/lib/chair-svg";
import { boxFor, hasPhoneBox, seats, type Form, type Tone } from "@/lib/chairs";

/** A still picture of the chairs, loaded as a small file. Decorative. */
export function ChairImage({ form, tone, className = "" }: { form: Form; tone: Tone; className?: string }) {
  const [w, h] = boxFor(form);
  const file = `/chairs/${form}-${tone}`;
  return (
    <picture>
      {hasPhoneBox(form) && <source media="(max-width: 47.99rem)" srcSet={`${file}-phone.svg`} />}
      <img src={`${file}.svg`} alt="" width={w} height={h} loading="lazy" className={className} />
    </picture>
  );
}

/**
 * A place the seventy-three chairs can come to rest. The picture itself is plain
 * markup, so it needs no JavaScript; <ChairFlight> hides it only while the chairs travel.
 * `inline` draws it with the page (for page openings); otherwise it is a cached file.
 */
export function ChairStage({ form, tone, label, seatTag, inline = false }: { form: Form; tone: Tone; label: string; seatTag?: "left" | "up" | "below"; inline?: boolean }) {
  const variants = hasPhoneBox(form) ? ([["wide", "max-md:hidden"], ["phone", "md:hidden"]] as const) : ([["wide", ""]] as const);
  return variants.map(([name, visible]) => {
    const box = boxFor(form, name === "phone");
    const gold = seats(form, box)[0]!;
    const spot = { left: `${(gold.x / box[0]) * 100}%`, top: `${(gold.y / box[1]) * 100}%`, "--r": `${(gold.s / box[0]) * 100}cqw` } as CSSProperties;
    const id = `${form.replace(/\W/g, "")}-${name}`;
    return (
      <div key={name} data-chairs={form} data-tone={tone} data-box={box.join(" ")} className={`chairs ${visible}`} style={{ "--w": box[0], "--h": box[1] } as CSSProperties}>
        {inline ? (
          <svg role="img" aria-label={label} viewBox={`0 0 ${box[0]} ${box[1]}`} className="chair-art" dangerouslySetInnerHTML={{ __html: chairMarkup(form, tone, box, id) }} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- local SVG needs no optimisation
          <img src={`/chairs/${form}-${tone}${name === "phone" ? "-phone" : ""}.svg`} alt={label} width={box[0]} height={box[1]} loading="lazy" className="chair-art" />
        )}
        <button type="button" data-grab className="chair-grab" style={spot} aria-label="The gold seat. Drag it, or press the arrow keys, and the other chairs make room." />
        {seatTag && <Link href="/get-involved" className={`chair-tag chair-tag-${name === "phone" && seatTag === "left" ? "below" : seatTag}`} style={spot}>Your seat?</Link>}
      </div>
    );
  });
}
