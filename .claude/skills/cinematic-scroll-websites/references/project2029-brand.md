# Project 2029 rules

In this repository these rules override SKILL.md, craft.md, media.md and every design prompt.
Take a design's scroll mechanics, layout logic and timing only. Never its brand, colours, fonts, words or pictures.

The code is the source of truth. Re-read it before building:
`src/app/globals.css`, `src/components/brand.tsx`, `src/content/`, `docs/content-register.md`.

## Look
- Colours: use the tokens in `globals.css`. Core: red `#bf1230`, navy `#0b2259`, parchment `#f3e9d2`, ink `#141414`, gold `#f4b223`.
- Type: Anton (`font-shout`, uppercase headlines), Archivo 700/900 (`font-statement`), Public Sans (body). Self-hosted; no Google Fonts.
- Logo: use `Logo` from `brand.tsx`. Never restyle or animate it.
- Flag device: `Stripes`, always exactly eleven.
- Motifs: the empty gold chair and the 73 House seats.

## Words
- Name, sign-off, description and attribution come from `src/content/site.ts`.
- Non-partisan: never endorse or picture a party or candidate.
- Never invent figures, quotes, stories, contacts or events. Factual claims need a source in `src/content/sources.ts` and a line in the content register.

## Pictures and film
- Show no real person without recorded consent (guardian consent under 18).
- Generated art must show no real person and be captioned "Illustration".

## This codebase
- Build inside the Next.js app as React components, not as a single `index.html`. Put media in `public/`.
- The CSP in `next.config.ts` is `script-src 'self'`. `assets/scrub.js` loads mp4box from unpkg, so self-host that file
  and check the worker runs under the CSP. Do not loosen the CSP for a CDN. Prefer coded scenes where film adds little.
- All motion is off under `prefers-reduced-motion`, and the page reads without JavaScript.
- Before handing over: `npm run check` and `npm run test:e2e`.
