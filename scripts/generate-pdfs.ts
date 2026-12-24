/** Builds the downloadable PDFs from the same content as the web pages. Run: npm run assets:pdf */
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { resources } from "../src/content/resources";
import { sources } from "../src/content/sources";

const b64 = (file: string) => readFileSync(file).toString("base64");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const logo = b64("public/brand/project2029-horizontal-light.svg");
const font = (family: string, file: string, weight: number) =>
  `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${b64(`src/assets/fonts/${file}`)})}`;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage();
for (const r of resources) {
  await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(r.title)} · Project 2029</title><style>
    ${font("Anton", "anton-latin-400-normal.woff2", 400)}${font("Archivo", "archivo-latin-900-normal.woff2", 900)}${font("PS", "public-sans-latin-wght-normal.woff2", 400)}
    body{font-family:PS,Arial;font-size:11pt;line-height:1.55;color:#141414;margin:0}
    h1{font-family:Anton;font-weight:400;text-transform:uppercase;color:#0b2259;font-size:34pt;line-height:1.05;margin:22pt 0 8pt}
    h2{font-family:Archivo;color:#0b2259;font-size:13pt;margin:18pt 0 4pt;break-after:avoid}
    .kicker{color:#bf1230;font-family:Archivo;text-transform:uppercase;letter-spacing:.15em;font-size:8pt;margin:28pt 0 0}
    .kicker+h1{margin-top:6pt}.lead{font-size:13pt}ul{padding-left:14pt}.src{border-top:1.5pt solid #0b2259;margin-top:22pt;padding-top:8pt;color:#5e574b;font-size:8.5pt;overflow-wrap:anywhere}
  </style></head><body>
    <img alt="Project 2029" style="width:150pt" src="data:image/svg+xml;base64,${logo}">
    <p class="kicker">${r.type}</p><h1>${esc(r.title)}</h1><p class="lead">${esc(r.description)}</p>
    ${r.sections.map((s) => `<h2>${esc(s.heading)}</h2>${(s.paragraphs ?? []).map((p) => `<p>${esc(p)}</p>`).join("")}${s.points ? `<ul>${s.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}`).join("")}
    <div class="src">${r.sources.map((id) => `<p>Source: ${esc(sources[id].publisher)}, ${sources[id].title}, ${sources[id].year}. ${sources[id].url} (checked ${sources[id].verified})</p>`).join("")}
    <p>A flagship initiative of the Youth Legislative Leadership and Accountability Initiative (YOLLAI). Project 2029 does not endorse any candidate or party.<br>Version 0.1 · Awaiting Project 2029 approval · Not legal advice.</p></div>
  </body></html>`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.pdf({ path: `public/downloads/${r.slug}.pdf`, format: "A4", printBackground: true, tagged: true, outline: true, margin: { top: "18mm", bottom: "18mm", left: "20mm", right: "20mm" } });
  console.log("wrote", r.slug);
}
await browser.close();
