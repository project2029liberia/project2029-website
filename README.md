# Project 2029 website

Website for Project 2029, a flagship initiative of the Youth Legislative Leadership and Accountability Initiative (YOLLAI).

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, zod and Lucide. Motion is CSS plus one `IntersectionObserver`.

> **This is a pre-launch build.** Search engines are blocked and a preview strip is shown until `NEXT_PUBLIC_SITE_LAUNCHED=true`. Read [docs/content-register.md](docs/content-register.md) before launching.

## Run it

Needs Node 20.9 or newer.

```bash
npm ci
```

```bash
npm run dev
```

## Commands

| Command | What it does |
|---|---|
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript |
| `npm test` | Unit tests (form rules, rate limit, content integrity) |
| `npm run test:e2e` | Playwright: routes, journeys, keyboard, API guards, axe. Build first. |
| `npm run test:e2e:drafts` | Rebuilds with placeholders visible and tests story and video states. Run `npm run build` again afterwards. |
| `npm run check` | Lint, types, unit tests and build |
| `npm run assets:pdf` | Regenerates the PDFs in `public/downloads` from `src/content/resources.ts` |

On a new machine, install the test browser once with `npx playwright install chromium`.

## Settings

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public address, used for canonical links, sitemap and share previews |
| `NEXT_PUBLIC_SITE_LAUNCHED` | `true` allows indexing and removes the preview strip |
| `NEXT_PUBLIC_SHOW_DRAFTS` | `true` shows labelled placeholder stories and video (private previews only) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact address in the footer and privacy notice. Defaults to info@project2029liberia.org |
| `INTEREST_WEBHOOK_URL` / `INTEREST_WEBHOOK_TOKEN` | Server-only. Where form submissions are stored |

`NEXT_PUBLIC_*` values are fixed at build time, so rebuild after changing them.

## Routes

`/`, `/about`, `/pillars`, `/pillars/[slug]` (5), `/did-you-know`, `/youth-voices`, `/youth-voices/[slug]` (drafts only until stories exist), `/resources`, `/resources/[slug]` (4), `/gallery-video`, `/get-involved`, `/privacy`, plus `/api/interest`, sitemap, robots and social image.

## Where things live

| Path | Contents |
|---|---|
| `src/content/` | All editable content: pillars, stories, resources, facts, sources, media |
| `src/app/globals.css` | Design tokens (brand colours, type scale) and the motion system |
| `src/components/` | Shared components |
| `public/brand/` | Logo files |
| `src/assets/illustrations/` | Illustrations |

### Publishing content

Each item has a `status`: `placeholder` (hidden unless drafts are on), `sourced` (written from the cited source, awaiting team approval) or `approved`.

- **Story:** add it to `src/content/stories.ts` only after consent is recorded (and guardian consent for under-18s).
- **Photograph:** put the file in `public/photos/` and add it to `photos` in `src/content/media.ts` with place, date and consent record.
- **Video:** add its YouTube id to `allVideos` in the same file. It loads from `youtube-nocookie.com` only after the visitor presses play.
- **Figure:** add it to `src/content/facts.ts` with a source in `sources.ts`, and record it in the content register.

## Video player

Every page has a collapsible player for recent uploads (bottom left, resizable by dragging its edge) and a "Follow us" box (bottom right); links are in `socialLinks` in `src/content/site.ts`. Set `youtubeChannelId` in `src/content/site.ts` (or the `YOUTUBE_CHANNEL_ID` variable) to the channel id, which starts with `UC`. It refreshes hourly from the channel's public feed and needs no API key. It is set to the team's channel; until a video is uploaded it says none are published.

## Forms

Registrations go through the team's Google Form, embedded on `/get-involved`. Its public link is `membershipFormUrl` in `src/content/site.ts`; responses are managed in Google Forms.

The site also has its own short note-of-interest form. It is hidden unless `INTEREST_WEBHOOK_URL` is set (or drafts are on, where it runs as a labelled demo that stores nothing).

With it, the server sends a `POST` with JSON (`name`, `contact`, `county`, `pathway`, `organisation`, `message`, `consent`, `submittedAt`) and, if set, `Authorization: Bearer <token>`. Any 2xx response counts as delivered. Anything else shows the visitor an error saying nothing was saved. Point it at a CRM, a database function or an automation tool that stores the data securely.

## Deploying

Any host that runs Next.js with a Node server works (for example Vercel, Railway or Render). The `/get-involved` page and the form endpoint need a server, so a static export will not do.

Before launch:

1. Clear the approvals in [docs/content-register.md](docs/content-register.md).
2. Set the variables above, with the real domain.
3. Put HTTPS and a proxy that sets `X-Forwarded-For` in front of the app (managed hosts do).
4. Send one real test submission through the Google Form.
5. Have the privacy notice reviewed.

See [docs/review.md](docs/review.md) for design notes, test results and security review.
