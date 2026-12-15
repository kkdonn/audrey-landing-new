# AudRI website handoff — 15 December 2026

This is the pickup note for the next version of getaudri.com. The Version 2 landing page is live. The older “do not deploy” instructions in this file are finished.

## What is live

- Production: https://www.getaudri.com
- Also: https://audrey-landing-new.vercel.app
- GitHub: `kkdonn/audrey-landing-new`, branch `main`
- Vercel project: `kkdonns-projects/audrey-landing-new` (`prj_MnbBToyRCFJ8EgbJKuBBi1c1hE4Y`)
- Latest shipped commit at the time of this note: `ff00cc8` (header logo). Production deploys from `main`.

A push to `main` is a production deploy. Do not push until the owner wants the change live.

## What shipped in this version

Source came from `~/Downloads/AudRI-Version-2.zip` (Lovable export, source commit `06c5398bba58665b0760ba93e6373f6e85de59f8`). It replaced the previous static page.

The live page is the Claims Governance landing page:

- Headline: “Can your team show why a claim was decided that way?”
- Browser tab title: `Audri | Claims Governance System for Insurance Industry`
- Header mark: the orange Audri logo (`public/audri-logo.png`), flower plus the word “audri”. The footer is still the text wordmark.
- The hero example still loops between the pass and fail findings. The play/pause button was removed.
- “Talk to us” and both “Request a design partner pilot” buttons open the visitor’s email app. They do not submit a form.

```text
mailto:contact@getaudri.com?subject=Design%20partner%20pilot
```

Nothing is sent until the visitor writes the message and sends it.

## How the site is built

- React 19, TypeScript, TanStack Start, TanStack Router, Vite, Tailwind CSS v4, Nitro.
- Landing page: `src/routes/index.tsx`
- Document title and shared head: `src/routes/__root.tsx` and the route `head()` in `index.tsx`. The tab title is the `title` meta. `og:title` is separate and still says “for P&C carriers”.
- Styles: `src/styles.css`
- Hero loop, findings board, and how-it-works rail: `src/components/audri-sequences.tsx`
- Logo file: `public/audri-logo.png` (resized from the owner’s square lockup)
- Canonical URL: `https://www.getaudri.com/`

`vite.config.ts` uses `@lovable.dev/vite-tanstack-config`. Do not add TanStack, React, Tailwind, or Nitro plugins again. Nitro uses the `vercel` preset when `VERCEL=1`, and `node-server` locally.

Local commands, from the repo root. `bun` is not on the PATH; use npx:

```bash
npx bun install
npx bun run dev
npx bun run test
npx bun run build
```

`package.json` pins `"node": "22.x"`. Keep that pin.

## Vercel settings that must stay

The project settings were changed in the dashboard, not only in `vercel.json`. `vercel.json` only sets `"framework": "tanstack-start"`.

| Setting | Value |
|---|---|
| Framework | `tanstack-start` |
| Install | `bun install` |
| Build | `bun run build` |
| Output directory | automatic (Nitro writes `.vercel/output`) |
| Node.js | `22.x` |

The first production build failed. The project was still on `pnpm install`, and `"engines": { "node": ">=22.12.0" }` made Vercel jump to Node 26. pnpm then crashed with `ERR_INVALID_THIS` while fetching packages. Do not switch the install command back to pnpm, and do not use an open-ended Node range.

## What is in the repo but not the live site

- `AudRILandingDecGovern/` is the previous static Decision Governance page. Vercel no longer copies that HTML.
- `client/`, `server/`, and `shared/` are the older Vite app. The current `package.json` does not build them.
- `node_modules`, `.output`, and `.vercel` are local build output. Do not commit them.

## Left for the next version

- Footer still says “AudRI” as text. Only the header uses the logo.
- The hero sentence still says “for P&C carriers and MGAs.” The tab title was changed; the body copy and `og:title` were not.
- The header logo is the full square lockup scaled to about 60px, so the “AUDit Realtime Intelligence” line is too small to read. A header-sized crop, or a flower-only mark, would read more clearly.
- Inquiries are mailto only. A form would be a new feature.
- Social preview title and description still use the older “P&C carriers” wording.
