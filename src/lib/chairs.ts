/**
 * Seventy-three chairs, one for each seat in the House (sourced in content/facts.ts).
 * Every formation places the same chairs, so they can move from one picture to the next.
 * Chair 0 is the visitor's: gold, and a little larger. Pure maths, shared by server and browser.
 */
export const CHAIRS = 73;
const OTHERS = CHAIRS - 1;

export type Tone = "red" | "green" | "blue" | "navy" | "parchment" | "ink";
/** bg: the field; chair: its approved partner; shade: the hard print shadow. */
export const toneColours: Record<Tone, { bg: string; chair: string; shade: string }> = {
  red: { bg: "#bf1230", chair: "#ffffff", shade: "#0b2259" },
  navy: { bg: "#0b2259", chair: "#f3e9d2", shade: "#141414" },
  green: { bg: "#1c6e40", chair: "#ffffff", shade: "#141414" },
  blue: { bg: "#1e4fb8", chair: "#f3e9d2", shade: "#0b2259" },
  parchment: { bg: "#f3e9d2", chair: "#0b2259", shade: "#5e574b" },
  ink: { bg: "#141414", chair: "#f3e9d2", shade: "#0b2259" },
};
export const GOLD = "#f4b223";
export const NAVY = "#0b2259";

export interface Seat { x: number; y: number; /** radians */ a: number; /** size */ s: number }
type Spot = Omit<Seat, "s">;
type Point = [number, number];
interface Plan { size: number; gold: Spot & { grow: number }; rest: Spot[] }

/** A moulded plastic chair seen from above, 100 units square, facing up. */
const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
export const CHAIR_BODY = `${box(19, 4, 62, 66, 10)}${box(3, 22, 15, 58, 7)}${box(82, 22, 15, 58, 7)}M6 68Q50 84 94 68L92 86Q50 108 8 86z`;
export const CHAIR_LINES = "M36 24V54M50 24V54M64 24V54M17 73Q50 85 83 73";

/** The same "random" number for the same chair every time, on server and browser alike. */
const chance = (i: number) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

const lengthOf = (p: Point[]) => p.slice(1).reduce((sum, q, i) => sum + Math.hypot(q[0] - p[i]![0], q[1] - p[i]![1]), 0);

/** n chairs evenly spaced along a line, each turned to follow it. */
function along(p: Point[], n: number, closed = false): Spot[] {
  const marks = [0];
  for (let i = 1; i < p.length; i++) marks.push(marks[i - 1]! + Math.hypot(p[i]![0] - p[i - 1]![0], p[i]![1] - p[i - 1]![1]));
  const total = marks.at(-1)!;
  return Array.from({ length: n }, (_, k) => {
    const d = n === 1 ? total / 2 : (total * k) / (closed ? n : n - 1);
    let i = 1;
    while (i < p.length - 1 && marks[i]! < d) i++;
    const f = (d - marks[i - 1]!) / (marks[i]! - marks[i - 1]!);
    const [a, b] = [p[i - 1]!, p[i]!];
    return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, a: Math.atan2(b[1] - a[1], b[0] - a[0]) };
  });
}

/** Letters and figures as strokes in a unit square. */
const glyphs: Record<string, Point[][]> = {
  S: [[[1, 0.15], [0.93, 0.04], [0.75, 0], [0.25, 0], [0.07, 0.04], [0, 0.15], [0, 0.35], [0.07, 0.45], [0.25, 0.5], [0.75, 0.5], [0.93, 0.55], [1, 0.65], [1, 0.85], [0.93, 0.96], [0.75, 1], [0.25, 1], [0.07, 0.96], [0, 0.85]]],
  E: [[[0, 0], [0, 1]], [[0.36, 0], [1, 0]], [[0.36, 0.5], [0.88, 0.5]], [[0.36, 1], [1, 1]]],
  A: [[[0, 1], [0, 0.18], [0.1, 0.05], [0.3, 0], [0.7, 0], [0.9, 0.05], [1, 0.18], [1, 1]], [[0.35, 0.58], [0.65, 0.58]]],
  T: [[[0, 0], [1, 0]], [[0.5, 0.17], [0.5, 1]]],
  "?": [[[0, 0.2], [0.08, 0.05], [0.3, 0], [0.7, 0], [0.92, 0.05], [1, 0.18], [1, 0.34], [0.9, 0.46], [0.6, 0.55], [0.5, 0.63], [0.5, 0.74]]],
  "0": [[[0.4, 0], [0.7, 0], [0.92, 0.05], [1, 0.18], [1, 0.82], [0.92, 0.95], [0.7, 1], [0.3, 1], [0.08, 0.95], [0, 0.82], [0, 0.18], [0.08, 0.05], [0.22, 0.01]]],
  "1": [[[0.12, 0.17], [0.55, 0], [0.55, 1]]],
  "2": [[[0, 0.2], [0.08, 0.05], [0.3, 0], [0.7, 0], [0.92, 0.05], [1, 0.2], [1, 0.36], [0, 1]], [[0.25, 1], [1, 1]]],
  "3": [[[0, 0.1], [0.25, 0], [0.75, 0], [1, 0.1], [1, 0.38], [0.8, 0.49], [0.35, 0.49]], [[1, 0.62], [1, 0.88], [0.75, 1], [0.25, 1], [0, 0.9]]],
  "4": [[[0.75, 1], [0.75, 0], [0, 0.68], [0.6, 0.68]], [[0.92, 0.68], [1, 0.68]]],
  "5": [[[1, 0], [0, 0], [0, 0.44], [0.7, 0.44], [0.93, 0.49], [1, 0.62], [1, 0.85], [0.9, 0.96], [0.7, 1], [0.25, 1], [0, 0.92]]],
  "6": [[[1, 0.12], [0.75, 0], [0.3, 0], [0.08, 0.05], [0, 0.18], [0, 0.82], [0.08, 0.95], [0.3, 1], [0.7, 1], [0.92, 0.95], [1, 0.82], [1, 0.62], [0.9, 0.5], [0.7, 0.46], [0.22, 0.46]]],
  "7": [[[0, 0], [1, 0], [0.35, 1]]],
  "8": [[[0.4, 0], [0.7, 0], [0.94, 0.08], [0.94, 0.38], [0.7, 0.47], [0.3, 0.47], [0.06, 0.38], [0.06, 0.08], [0.2, 0.02]], [[0, 0.6], [0, 0.9], [0.25, 1], [0.75, 1], [1, 0.9], [1, 0.6]]],
  "9": [[[0.8, 0.55], [0.3, 0.55], [0.08, 0.5], [0, 0.38], [0, 0.17], [0.08, 0.05], [0.3, 0], [0.7, 0], [0.92, 0.05], [1, 0.17], [1, 0.83], [0.92, 0.95], [0.7, 1], [0.15, 1]]],
};

/** The gold chair is the dot of the question mark, or the full stop after a figure. */
function word(w: number, h: number, text: string): Plan {
  const asks = text.includes("?");
  const cells = text.length + (asks ? 0 : 0.35);
  const gap = Math.min(w * 0.05, h * 0.16);
  const cell = Math.min((w - gap * (Math.ceil(cells) - 1)) / cells, h * 0.95);
  const tall = Math.min(h, cell * (text.length < 3 ? 1.75 : 2.6));
  const top = (h - tall) / 2;
  let gold: Spot = { x: text.length * (cell + gap) + cell * 0.1, y: top + tall * 0.9, a: 0 };
  const strokes = [...text].flatMap((c, i) => {
    const x = i * (cell + gap);
    if (c === "?") gold = { x: x + cell / 2, y: top + tall * 0.985, a: 0 };
    return glyphs[c]!.map((p) => p.map(([u, v]): Point => [x + cell * (0.1 + u * 0.8), top + v * tall]));
  });
  // Find the spacing that uses exactly the right number of chairs.
  let [low, high] = [1, 400];
  for (let k = 0; k < 40; k++) {
    const mid = (low + high) / 2;
    if (strokes.reduce((n, p) => n + 1 + lengthOf(p) / mid, 0) > OTHERS) low = mid;
    else high = mid;
  }
  const share = strokes.map((p) => 1 + lengthOf(p) / high);
  const count = share.map(Math.floor);
  const spare = OTHERS - count.reduce((a, b) => a + b, 0);
  share.map((v, i) => [v % 1, i] as const).sort((a, b) => b[0] - a[0]).slice(0, spare).forEach(([, i]) => count[i]!++);
  return { size: Math.min(high * 0.93, tall * 0.13, cell * 0.29), gold: { ...gold, grow: 1.5 }, rest: strokes.flatMap((p, i) => along(p, count[i]!)) };
}

const formations = {
  /** Identify: one person picked out of a crowd. */
  crowd(w: number, h: number): Plan {
    const cols = Math.round(Math.sqrt((80 * w) / h));
    const rows = Math.ceil(80 / cols);
    const [cx, cy] = [w * 0.56, h * 0.52];
    const spots = Array.from({ length: cols * rows }, (_, i): Point => [
      (((i % cols) + 0.5 + (chance(i) - 0.5) * 0.42) * w) / cols,
      ((Math.floor(i / cols) + 0.5 + (chance(i + 99) - 0.5) * 0.42) * h) / rows,
    ]).sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy));
    const [gx, gy] = spots.shift()!;
    return {
      size: Math.min(w / cols, h / rows) * 0.62,
      gold: { x: gx, y: gy, a: 0.25, grow: 1.35 },
      rest: spots.slice(0, OTHERS).sort((a, b) => a[0] - b[0]).map(([x, y], i) => ({ x, y, a: chance(i + 7) * Math.PI * 2 })),
    };
  },
  /** Vet: everyone goes through the same line. */
  queue(w: number, h: number): Plan {
    const row = h / 5;
    const r = row / 2;
    const path: Point[] = [];
    for (let i = 0; i < 5; i++) {
      const y = row * (i + 0.5);
      const [from, to] = i % 2 ? [w - r, r] : [r, w - r];
      path.push([from, y], [to, y]);
      if (i < 4) for (let k = 1; k < 8; k++) {
        const t = (k / 8 - 0.5) * Math.PI;
        path.push([to + (i % 2 ? -1 : 1) * Math.cos(t) * r * 0.9, y + r + Math.sin(t) * r]);
      }
    }
    const spots = along(path, CHAIRS).map((p) => ({ ...p, a: p.a + Math.PI / 2 }));
    return { size: Math.min((lengthOf(path) / OTHERS) * 0.86, row * 0.66), gold: { ...spots[OTHERS]!, grow: 1.3 }, rest: spots.slice(0, OTHERS) };
  },
  /** Prepare: a room of learners. */
  rows(w: number, h: number): Plan {
    const c = Math.min(w / 9, h / 9.6);
    const [left, top] = [(w - c * 9) / 2, (h - c * 9.6) / 2];
    return { size: c * 0.72, gold: { x: w / 2, y: top + c * 0.6, a: Math.PI, grow: 1.35 }, rest: Array.from({ length: OTHERS }, (_, i) => ({ x: left + c * ((i % 9) + 0.5), y: top + c * (2.1 + Math.floor(i / 9)), a: 0 })) };
  },
  /** Elect: a mark on a ballot. */
  tick(w: number, h: number): Plan {
    const u = Math.min(w / 1.2, h);
    const [x, y] = [(w - u * 1.12) / 2, (h - u) / 2];
    const line = (k: number): Point[] => [[x + 0.06 * u, y + 0.56 * u + k], [x + 0.37 * u, y + 0.85 * u + k], [x + 1.06 * u, y + 0.1 * u + k]];
    return { size: u * 0.0677, gold: { x: x + 1.1 * u, y: y + 0.028 * u, a: 0.5, grow: 1.9 }, rest: [-1, 0, 1].flatMap((k) => along(line(k * u * 0.124), 24)) };
  },
  /** Account: a circle around the one who must answer. */
  circle(w: number, h: number): Plan {
    const r = (Math.min(w, h) / 2) * 0.94;
    return {
      size: r * 0.145, gold: { x: w / 2, y: h / 2, a: 0, grow: 1.7 },
      rest: ([[14, 0.46], [24, 0.69], [34, 0.92]] as const).flatMap(([n, k], ring) => Array.from({ length: n }, (_, i) => {
        const t = (i / n) * Math.PI * 2 + ring * 0.1;
        return { x: w / 2 + Math.cos(t) * r * k, y: h / 2 + Math.sin(t) * r * k, a: t - Math.PI / 2 };
      })),
    };
  },
  /** Our Pillars: five steps, the gold seat at the top. */
  stairs(w: number, h: number): Plan {
    const c = Math.min(w / 16.6, h / 9.8);
    let x = (w - c * 16.6) / 2;
    const rest = [6, 10, 14, 18, 24].flatMap((n) => {
      const step = Array.from({ length: n }, (_, i) => {
        const inRow = Math.min(3, n - Math.floor(i / 3) * 3);
        return { x: x + c * ((i % 3) + 0.5 + (3 - inRow) / 2), y: h - c * (Math.floor(i / 3) + 0.5), a: 0 };
      });
      x += c * 3.4;
      return step;
    });
    return { size: c * 0.82, gold: { x: x - c * 1.9, y: h - c * 8.95, a: 0, grow: 1.5 }, rest };
  },
  /** Youth Voices: a speech bubble. */
  bubble(w: number, h: number): Plan {
    const u = Math.min(w / 1.3, h);
    const [x, y] = [(w - u * 1.3) / 2, (h - u) / 2];
    const outline = ([[0.42, 0.76], [0.2, 0.98], [0.22, 0.76], [0.12, 0.74], [0.04, 0.66], [0.03, 0.5], [0.03, 0.2], [0.06, 0.08], [0.18, 0.03], [0.65, 0.03], [1.12, 0.03], [1.24, 0.08], [1.27, 0.2], [1.27, 0.55], [1.24, 0.7], [1.12, 0.76], [0.5, 0.76]] as Point[]).map(([a, b]): Point => [x + a * u, y + b * u]);
    const words = [0.24, 0.4, 0.56].flatMap((v) => Array.from({ length: 8 }, (_, i) => ({ x: x + u * (0.22 + i * 0.105), y: y + u * v, a: 0 })));
    return { size: (lengthOf(outline) / 47) * 0.86, gold: { x: x + u * 1.02, y: y + u * 0.88, a: -0.4, grow: 1.7 }, rest: [...along(outline, 48), ...words] };
  },
  /** Resources: an open book. */
  book(w: number, h: number): Plan {
    const u = Math.min(w / 1.5, h);
    const [x, y] = [(w - u * 1.5) / 2, (h - u) / 2];
    const put = ([a, b]: Point): Point => [x + a * u, y + b * u];
    const page: Point[] = [[0.75, 0.2], [0.6, 0.1], [0.35, 0.07], [0.05, 0.12], [0.05, 0.82], [0.35, 0.77], [0.6, 0.8], [0.75, 0.9]];
    const lines = [0.3, 0.45, 0.6].flatMap((v) => Array.from({ length: 5 }, (_, i) => [
      { x: x + u * (0.17 + i * 0.105), y: y + u * (v - 0.02 * Math.sin(i)), a: 0 },
      { x: x + u * (0.91 + i * 0.105), y: y + u * (v - 0.02 * Math.sin(4 - i)), a: 0 },
    ]).flat());
    return {
      size: u * 0.092, gold: { x: x + u * 1.36, y: y + u * 0.02, a: 0.3, grow: 1.7 },
      rest: [...along(page.map(put), 20), ...along(page.map(([a, b]) => put([1.5 - a, b])), 20).slice(1, 19), ...along([put([0.75, 0.34]), put([0.75, 0.78])], 4), ...lines],
    };
  },
  /** Gallery & Video: an eye. */
  eye(w: number, h: number): Plan {
    const u = Math.min(w / 2, h * 1.05) * 0.95;
    const [cx, cy] = [w / 2, h / 2];
    const lid = (side: 1 | -1) => Array.from({ length: 41 }, (_, i): Point => [cx + side * (2 * u * (i / 40) - u), cy - side * Math.sin((i / 40) * Math.PI) * u * 0.52]);
    const iris = Array.from({ length: 24 }, (_, i) => {
      const t = (i / 24) * Math.PI * 2;
      return { x: cx + Math.cos(t) * u * 0.36, y: cy + Math.sin(t) * u * 0.36, a: t - Math.PI / 2 };
    });
    return { size: u * 0.083, gold: { x: cx, y: cy, a: 0, grow: 2.6 }, rest: [...along(lid(1), 24, true), ...along(lid(-1), 24, true), ...iris] };
  },
  /** Get Involved: a full table, and your seat pulled out. */
  table(w: number, h: number): Plan {
    const n = w > h ? 3 : 5;
    const [a, b] = [w / 2, h * 0.46];
    const rim = Array.from({ length: 401 }, (_, i): Point => {
      const t = Math.PI / 2 + (i / 400) * Math.PI * 2;
      const [c, s] = [Math.cos(t), Math.sin(t)];
      return [w / 2 + a * Math.sign(c) * Math.abs(c) ** (2 / n), b + b * Math.sign(s) * Math.abs(s) ** (2 / n)];
    });
    return { size: (lengthOf(rim) / 75) * 0.82, gold: { x: w / 2, y: h * 0.985, a: 0, grow: 1.9 }, rest: along(rim, 76).slice(2, 74).map((p) => ({ ...p, a: p.a + Math.PI })) };
  },
  /** Privacy: a padlock, the gold seat its keyhole. */
  lock(w: number, h: number): Plan {
    const u = Math.min(w / 0.8, h);
    const [x, y] = [(w - u * 0.8) / 2, (h - u) / 2];
    const body: Spot[] = [];
    for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) if (!((r === 2 || r === 3) && i > 2 && i < 6)) body.push({ x: x + u * (0.4 + (i - 4) * 0.092), y: y + u * (0.5 + r * 0.094), a: 0 });
    const arch = (p: Point[], n: number) => along(p.map(([a, b]): Point => [x + a * u, y + b * u]), n);
    const outer = Math.ceil((OTHERS - body.length) * 0.58);
    return {
      size: u * 0.08, gold: { x: x + u * 0.4, y: y + u * 0.735, a: 0, grow: 2 },
      rest: [...body, ...arch([[0.17, 0.4], [0.17, 0.24], [0.22, 0.12], [0.32, 0.05], [0.4, 0.04], [0.48, 0.05], [0.58, 0.12], [0.63, 0.24], [0.63, 0.4]], outer), ...arch([[0.27, 0.4], [0.27, 0.26], [0.33, 0.17], [0.4, 0.15], [0.47, 0.17], [0.53, 0.26], [0.53, 0.4]], OTHERS - body.length - outer)],
    };
  },
  /** Footer: everyone in line, with one place left at the end. */
  line(w: number, h: number): Plan {
    const rows = w < 700 ? 4 : 1;
    const cols = Math.ceil(CHAIRS / rows);
    const edge = 10; // room for the ring around the last chair
    const d = (w - edge * 2) / cols;
    const spots = Array.from({ length: CHAIRS }, (_, i) => ({ x: edge + d * ((i % cols) + 0.5), y: h / 2 + (Math.floor(i / cols) - (rows - 1) / 2) * d * 1.25, a: 0 }));
    return { size: d * 0.8, gold: { ...spots[OTHERS]!, grow: 1.25 }, rest: spots.slice(0, OTHERS) };
  },
};

export type Form = keyof typeof formations | `word:${string}`;

/** The box each formation is drawn in, in SVG units: [wide screens, phones where different]. */
const boxes: Partial<Record<keyof typeof formations | "word" | "figure", [Point, Point?]>> = {
  word: [[1300, 340], [720, 330]], figure: [[640, 540]], crowd: [[640, 600]], queue: [[660, 600]], tick: [[660, 560]], stairs: [[680, 440]],
  bubble: [[700, 560]], book: [[720, 510]], eye: [[720, 420]], table: [[1300, 730], [360, 610]], lock: [[540, 650]], line: [[1300, 44], [360, 120]],
};
const square: [Point, Point?] = [[620, 620]];
export function boxFor(form: Form, phone = false): Point {
  const key = form.startsWith("word:") ? (form.length < 8 ? "figure" : "word") : (form as keyof typeof formations);
  const [wide, narrow] = boxes[key] ?? square;
  return (phone && narrow) || wide;
}
export const hasPhoneBox = (form: Form) => boxFor(form) !== boxFor(form, true);

/** Every chair's place in a w by h box. The first is gold. */
export function seats(form: Form, [w, h]: Point): Seat[] {
  // Margin for the chairs' own width, and for the disc behind the gold one.
  const line = form === "line";
  const m = line ? 0 : Math.min(w, h) * 0.075;
  const [iw, ih] = [w - 2 * m, h - 2 * m];
  const plan = form.startsWith("word:") ? word(iw, ih, form.slice(5)) : formations[form as keyof typeof formations](iw, ih);
  const { grow, ...gold } = plan.gold;
  return [{ ...gold, s: plan.size * grow }, ...plan.rest.map((p, i) => ({ ...p, a: line ? 0 : p.a + (chance(i + 4) - 0.5) * 0.13, s: plan.size }))].map((p) => ({ ...p, x: p.x + m, y: p.y + m }));
}
