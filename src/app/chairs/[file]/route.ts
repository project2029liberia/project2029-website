import { boxFor, hasPhoneBox, type Form, type Tone } from "@/lib/chairs";
import { chairSvg } from "@/lib/chair-svg";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Resting chair pictures as cacheable files, so they add nothing to the weight of a page. */
const pictures: [Form, Tone][] = [["crowd", "navy"], ["queue", "parchment"], ["rows", "green"], ["tick", "red"], ["circle", "blue"], ["line", "navy"]];

export const generateStaticParams = () =>
  pictures.flatMap(([form, tone]) => [`${form}-${tone}.svg`, ...(hasPhoneBox(form) ? [`${form}-${tone}-phone.svg`] : [])]).map((file) => ({ file }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const [form, tone, phone] = (await params).file.replace(".svg", "").split("-") as [Form, Tone, string?];
  return new Response(chairSvg(form, tone, boxFor(form, !!phone)), { headers: { "content-type": "image/svg+xml" } });
}
