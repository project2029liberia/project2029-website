/** Draws a visitor's statement as a branded 4:5 image, entirely in the browser. */

const WIDTH = 1080;
const HEIGHT = 1350;
const MARGIN = 90;
const colors = { parchment: "#F3E9D2", navy: "#0B2259", red: "#BF1230", gold: "#F4B223", stone: "#5E574B" };

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
}

/** Splits text into lines no wider than max, breaking a word only if it cannot fit on a line of its own. */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const joined = line ? `${line} ${word}` : word;
    if (ctx.measureText(joined).width <= max) {
      line = joined;
      continue;
    }
    if (line) lines.push(line);
    line = "";
    for (const char of word) {
      if (line && ctx.measureText(line + char).width > max) {
        lines.push(line);
        line = "";
      }
      line += char;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function drawShareCard({ text, county, topic }: { text: string; county: string; topic: string }): Promise<Blob> {
  const root = getComputedStyle(document.documentElement);
  const family = (name: string) => root.getPropertyValue(name).trim() || "Arial";
  const statement = (size: number) => `900 ${size}px ${family("--font-archivo")}`;
  const body = (weight: number, size: number) => `${weight} ${size}px ${family("--font-public")}`;
  const [logo] = await Promise.all([
    loadImage("/brand/project2029-horizontal-light.svg"),
    // Only the brand face is requested: asking for the local fallback too fails where Arial is missing.
    document.fonts.load(`900 60px ${family("--font-archivo").split(",")[0]}`),
    document.fonts.load(`600 30px ${family("--font-public").split(",")[0]}`),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  const inner = WIDTH - MARGIN * 2;

  ctx.fillStyle = colors.parchment;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.strokeStyle = colors.gold;
  ctx.lineWidth = 24;
  ctx.strokeRect(12, 12, WIDTH - 24, HEIGHT - 24);

  // The supplied logo file, scaled in proportion and otherwise untouched.
  const logoWidth = 480;
  ctx.drawImage(logo, MARGIN, 100, logoWidth, (logoWidth * logo.height) / logo.width);

  ctx.textBaseline = "top";
  ctx.fillStyle = colors.red;
  ctx.font = statement(30);
  ctx.fillText(`${county} · ${topic}`.toUpperCase(), MARGIN, 310);

  // The largest type size at which the whole statement fits.
  const top = 400;
  const room = 640;
  let size = 100;
  let lines: string[] = [];
  for (; size >= 36; size -= 4) {
    ctx.font = statement(size);
    lines = wrap(ctx, `“${text}”`, inner);
    if (lines.length * size * 1.18 <= room) break;
  }
  ctx.fillStyle = colors.navy;
  const start = top + Math.max(0, (room - lines.length * size * 1.18) / 2);
  lines.forEach((line, i) => ctx.fillText(line, MARGIN, start + i * size * 1.18));

  // So a shared card cannot be mistaken for something Project 2029 said.
  ctx.fillStyle = colors.stone;
  ctx.font = body(600, 28);
  ctx.fillText("A personal view from the person who shared it.", MARGIN, 1090);
  ctx.fillText("Not a statement by Project 2029.", MARGIN, 1128);
  ctx.fillStyle = colors.navy;
  ctx.font = statement(34);
  ctx.fillText("#Project2029", MARGIN, 1186);

  // The flag stripes: always exactly eleven.
  const stripe = 8;
  for (let i = 0; i < 11; i++) {
    ctx.fillStyle = i % 2 === 0 ? colors.red : "#FFFFFF";
    ctx.fillRect(24, HEIGHT - 24 - stripe * (11 - i), WIDTH - 48, stripe);
  }

  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not create the image"))), "image/png"));
}
