import { CHAIR_BODY, CHAIR_LINES, GOLD, NAVY, seats, toneColours, type Form, type Tone } from "./chairs";

const n = (v: number, places = 1) => String(Number(v.toFixed(places)));

/**
 * The inside of a chair picture. The chairs are drawn once and reused in a second
 * colour, slightly offset, for the hard print shadow.
 */
export function chairMarkup(form: Form, tone: Tone, box: [number, number], id: string) {
  const { bg, chair, shade } = toneColours[tone];
  const [gold, ...rest] = seats(form, box);
  const at = (p: { x: number; y: number; a: number; s: number }) =>
    `translate(${n(p.x)} ${n(p.y)})rotate(${n((p.a * 180) / Math.PI, 0)})scale(${n(p.s / 100, 3)})`;
  const g = gold!;
  const s = rest[0]!.s;
  const disc = bg === NAVY || bg === toneColours.ink.bg
    ? `<circle cx="${n(g.x)}" cy="${n(g.y)}" r="${n(g.s * 0.84)}" fill="none" stroke="${GOLD}" stroke-width="${n(Math.max(1.5, g.s * 0.06))}"/>`
    : `<circle cx="${n(g.x)}" cy="${n(g.y)}" r="${n(g.s * 0.82)}" fill="${NAVY}"/>`;
  const line = 'fill="none" stroke-width="4.5" stroke-linecap="round"';
  return `<defs><g id="${id}c" transform="translate(-50 -50)"><path d="${CHAIR_BODY}" style="fill:var(--c)"/><path d="${CHAIR_LINES}" ${line} style="stroke:var(--l)"/></g></defs>`
    + `<use href="#${id}g" x="${n(s * 0.09)}" y="${n(s * 0.11)}" style="--c:${shade};--l:${shade}"/>`
    + `<g style="--c:${chair};--l:${bg}"><g id="${id}g" class="chair-set">${rest.map((p) => `<use href="#${id}c" transform="${at(p)}"/>`).join("")}</g></g>`
    + `<g class="chair-gold">${disc}<use href="#${id}c" transform="${at(g)}" style="--c:${GOLD};--l:${NAVY}"/></g>`;
}

export const chairSvg = (form: Form, tone: Tone, box: [number, number]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box[0]} ${box[1]}">${chairMarkup(form, tone, box, "p")}</svg>`;
