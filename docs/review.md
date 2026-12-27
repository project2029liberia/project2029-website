# Build review

## Design

The Stitch export set the direction: parchment and navy editorial layout, large condensed headlines, the empty chair. The build keeps that and changes these:

- Solid colour fields and open space in place of repeated outlined cards.
- A different opening for each page.
- The hero rings the empty gold chair. A 73-seat diagram carries the "who is in the room" question.
- Exactly eleven stripes wherever the flag device appears.
- Honest empty states where the export had sample stories and media.

The original export was not modified.

## Home page story (27 December 2026)

The home page now opens with a six-chapter scroll story (something close to home, a voice, learning, preparing, the handover, your turn) in place of the empty-chair opening and seat question. Scenes pin and rise over one another with a baton marker showing progress. With reduced motion, no JavaScript or a very short screen they stack as ordinary sections. No new pictures or video. About and Our Pillars open the same way.

## Usability pass (27 December 2026)

Watch and Follow us are icon-only on phones; a Join button sits in the phone header; the story shows the current chapter, has larger tap areas and a scroll cue; breadcrumb links are 44px tall; the About section menu stays under the header.

## Poster redesign (27 December 2026)

A bolder pass on top of the layout below: each story chapter is a full-screen poster in one brand colour that slides up over the last, inner pages open on a full colour field with very large titles, the pillars, ways to take part and sourced figures are colour bands, and a sign-off band on the home page moves only as the reader scrolls. Posters do not stick without scripting or with reduced motion. Gold and the other flag colours are now used as fields, so red is no longer the only accent.

## Ledger redesign (27 December 2026)

Every page now shares one layout: paper background, navy ink, red as the only accent, thin rules instead of colour slabs and cards, and an off-centre page opening (`PageHead`). The home, About and Pillars stories use native scrolling: on wide screens the words move and the picture holds; on phones the chapters stack. The empty-chair and 73-seat artwork are no longer used on page openings. This replaces the pinned, full-screen colour chapters described above.

## Motion

Headline line reveals, a red curtain over hero art, staggered stripes, the chair ring, one-time scroll reveals, pillar hover and focus panel, image zoom, button states, page fade, reading progress and section highlighting. All movement is off under `prefers-reduced-motion`. Only content below the screen is hidden before reveal, so the page reads without JavaScript.

## Test results (24 December 2026, local production build)

| Check | Result |
|---|---|
| Lint, type check | Pass |
| Unit tests | 10 passed |
| Playwright, desktop 1280 and mobile 390 | 113 passed, 9 skipped by design (tests that apply to one screen size) |
| Playwright, drafts build | 4 passed |
| axe (WCAG 2.0–2.2 A/AA and best practice), every route, menu, viewer, form errors | No violations |
| Overflow and clipped headings at 360, 390, 430, 768, 1024, 1280, 1440, 1920 | None |
| `npm audit` | 0 vulnerabilities |

Tested in Chromium only. Safari, Firefox, real phones and screen readers have not been tested.

## Lighthouse (local server, simulated throttling)

| | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Desktop, 9 pages | 100 | 100 | 100 | 69 | 0.2–0.5 s | 0 |
| Mobile, 9 pages | 98–100 | 100 | 100 | 69 | 0.8–2.3 s | 0 |

- **SEO 69** is the intentional pre-launch `noindex`. Re-run after setting `NEXT_PUBLIC_SITE_LAUNCHED=true`.
- **Mobile LCP** is within the 2.5 s target on all nine pages audited. Youth Voices is closest to it (2.3 s). Two habits keep it there: paper grain is drawn as a mask, not a background image, and above-the-fold images have no blur placeholder.
- INP needs real-user data. Total blocking time was 70 ms or less.

## Accessibility

Skip link, one `h1` per page, visible focus, native dialogs that trap and return focus, arrow-key tabs, labelled fields with linked errors and a focused summary, status messages, 44 px or larger controls on primary actions, brand-approved colour pairs.

## Security

| Area | Measure |
|---|---|
| Input | zod on client and server; unknown fields dropped; 8 KB body limit; JSON only |
| Output | React escaping; no user content is rendered as HTML |
| CSRF | Origin must match the host; no cookies or sessions are used |
| Spam and abuse | Honeypot, minimum fill time, 5 requests per 10 minutes per address |
| Headers | CSP, HSTS, nosniff, frame denial, referrer and permissions policies; no `X-Powered-By` |
| Secrets | Webhook URL and token are server-only; `.env*` ignored by git |
| Links | External links use `noopener noreferrer` |
| Data | Nothing kept in browser storage; no analytics or advertising cookies from the site. The embedded Google Form is Google's and may set its own |

Known limits:

- The rate limiter is in memory. On several instances or serverless hosting, add a shared store or the host's firewall.
- It trusts `X-Forwarded-For`, so the app must sit behind a proxy that sets it.
- The CSP allows `'unsafe-inline'` scripts because pages are statically rendered. A nonce-based policy would make them dynamic.
- Add a CAPTCHA or similar if spam appears once registration is real.
