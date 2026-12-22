# GAVIN.CH

Immersive personal technology portfolio for **Gavin Chesebe** — AI Engineer. Builder. Creative Technologist.

Live site: <https://gavinchesebe.vercel.app>

## Stack

React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · Three.js + React Three Fiber + Drei · GSAP · Framer Motion ·
Lucide · Node serverless functions (Vercel) · Gemini API (optional, server-side only)

## Local development

```bash
npm install
cp .env.example .env      # optional — the site works without any keys
npm run dev               # http://localhost:5173
```

The dev server mounts the same handlers used in production (`/api/assistant`, `/api/contact`), so the frontend talks
to an identical boundary locally and on Vercel.

| Command             | What it does                                             |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Dev server with API middleware                           |
| `npm run typecheck` | `tsc --noEmit` across client, server, api, scripts, tests |
| `npm test`          | Vitest suite (data integrity, rate limiter, API handlers) |
| `npm run build`     | Sitemap + typecheck + production build into `dist/`      |
| `npm run preview`   | Serves the production build (no API routes)              |

## Environment variables

Copy `.env.example` to `.env`. Every variable is optional; the site degrades honestly when a value is missing.

| Variable                    | Used by                | Effect when unset                                                  |
| --------------------------- | ---------------------- | ------------------------------------------------------------------ |
| `GEMINI_API_KEY`            | `/api/assistant`       | Assistant returns `not_configured`; the widget shows a static guide |
| `GEMINI_MODEL`              | `/api/assistant`       | Defaults to `gemini-2.5-flash`                                      |
| `CONTACT_WEBHOOK_URL`       | `/api/contact`         | Falls through to the email provider                                 |
| `CONTACT_PROVIDER_API_KEY`  | `/api/contact`         | With `CONTACT_FROM_EMAIL`, sends through Resend                     |
| `CONTACT_FROM_EMAIL`        | `/api/contact`         | Required for the Resend path                                        |
| `CONTACT_TO_EMAIL`          | `/api/contact`         | Defaults to the email in `src/data/profile.ts`                      |

No key is ever read by browser code. The Gemini key is used only inside the server handler and is never returned to
the client. There are no Firebase variables because no feature needs a database.

## Editing the content

All content lives in `src/data` and is typed by `src/types/index.ts`:

- `profile.ts` — name, headline, biography, education, availability, contact details, writing metadata
- `projects.ts` — projects, statuses, `implemented` vs `proposed`, links, case studies
- `skills.ts` — capability categories with qualitative levels (no percentages, no years of experience)
- `experiments.ts` — lab studies and working notes
- `articles.ts` — writing entries (all currently `planned`)

Two fields are deliberately left for you to decide:

- `profile.location` is empty, so no location is claimed anywhere. Set it to show it in the hero and contact section.
- `profile.availability.openToEmployment` is `false`. The hero badge only says "Open to opportunities" when you set it
  to `true`.

To publish an essay, set `status: 'published'`, `publishedAt`, `readingTimeMinutes` and `body` on the entry, or point
`externalUrl` at an external publication with `status: 'external'`. The sitemap picks published and external pieces up
automatically.

## Architecture

```
api/                 Vercel function entry points (thin wrappers)
server/lib/          HTTP helpers, rate limiter, assistant system instruction
server/routes/       Assistant and contact handlers (shared by Vercel and the dev server)
scripts/             Sitemap generator
src/app/             App shell and routes
src/components/      Reusable UI (common, cards, forms, layout, navigation)
src/scenes/          WebGL scenes and the canvas host
src/sections/        Page sections (intro, hero, about, capabilities, projects, lab, writing, contact)
src/features/        Assistant widget, project explorer, preferences, section navigation
src/data/            Typed content
src/hooks/           Small reusable hooks
src/services/        Browser-side API clients
src/styles/          Tailwind theme tokens and shared component classes
src/types/           Shared types
src/utils/           Helpers shared by client and server
tests/               Vitest suites
```

3D is progressive enhancement: every scene has a static fallback, an error boundary, context-loss handling, pauses when
off-screen, and a keyboard-accessible equivalent (the Lab list is synced with the 3D graph). Motion and 3D can be
switched off from the settings button in the header; the choice is remembered in `localStorage`.

## Deployment

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository. Framework preset: **Vite**. Build command and output
   directory come from `vercel.json` (`npm run build`, `dist`).
3. Add the environment variables from `.env.example` under **Project → Settings → Environment Variables**. Use
   different values for Preview and Production if you want the assistant live only in production.
4. Deploy. `api/assistant.ts` and `api/contact.ts` become serverless functions; everything else is rewritten to
   `index.html` for client-side routing.
5. For a custom domain: **Project → Settings → Domains**, add the domain, then point your DNS at the records Vercel
   shows. Update `profile.siteUrl`, the canonical/OG URLs in `index.html`, `useDocumentMeta` and `public/robots.txt`
   to the new domain.

The in-memory rate limiter keeps its window per warm function instance. That is enough to stop casual abuse; if the
site ever needs hard global limits, move the limiter to a shared store.

## Testing summary

Verified in this workspace:

- `npm run typecheck` — clean.
- `npm test` — 35 tests passing: content integrity (unique slugs, valid statuses, no project marked deployed without
  a live URL, no fabricated percentages or years, planned essays carry no publication date), the rate limiter, and both
  API handlers (method guard, validation, honeypot, honest `not_configured` / `delivery_failed` responses, upstream
  failure handling, rate limiting).
- `npm run build` — succeeds; 3D scenes are code-split into their own chunks.
- Browser pass against the dev server (desktop 1440×900, mobile 390×844, reduced motion): intro skip, section
  navigation and active-state highlighting, Lab selection, project and article routes, 404, assistant static fallback,
  contact form validation and the honest "not connected" state. No console errors and no uncaught exceptions.

Known, harmless: `THREE.Clock` prints a deprecation warning from inside React Three Fiber with three 0.188. It comes
from the library, not from this codebase.

Not verified here, because it needs credentials or a deployed environment:

- A real Gemini answer (no `GEMINI_API_KEY` was set). The handler is covered by tests with a mocked upstream.
- Actual message delivery through a webhook or Resend (covered by tests with a mocked provider).
- Production behaviour on Vercel, including custom domains and social preview rendering.

## Remaining external setup

1. `GEMINI_API_KEY` for the assistant.
2. One contact delivery route: `CONTACT_WEBHOOK_URL`, or `CONTACT_PROVIDER_API_KEY` + `CONTACT_FROM_EMAIL` (a verified
   sending domain in Resend).
3. Real project media to replace the labelled "Preview pending" placeholders in `src/data/projects.ts`.
4. The first published essay for MENTALIST.
5. Optional: `profile.location`, and `openToEmployment` if you are actively looking for roles.

## Notes on the content

- **Errands Service** is the only project marked deployed; its live URL was checked and returns 200.
- **KILIMO TRUST** and **M-BIMA** were added from public repositories on the same GitHub account. Their demo links are
  placeholders in their own READMEs, so they are marked `prototype`. Remove them from `src/data/projects.ts` if you do
  not want them listed.
- No testimonials, employer logos, awards, certifications, traffic statistics or user counts appear anywhere.
