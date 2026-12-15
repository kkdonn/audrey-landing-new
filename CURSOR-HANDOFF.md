# AudRI Version 2

This is the current AudRI landing-page source export. The application source is unchanged.

## Project

- React 19, TypeScript, TanStack Start and TanStack Router, Vite, Tailwind CSS v4.
- Landing page: `src/routes/index.tsx`.
- Shared page setup and fonts: `src/routes/__root.tsx`.
- Styling: `src/styles.css`.
- Illustrative examples and flow: `src/components/audri-sequences.tsx`.
- Email inquiries use mailto links. No application database or sign-in is required by the landing page.
- Fonts load from Google Fonts.

## Local commands

Install with `bun install`, then run `bun run dev`. Existing scripts include `bun run build` and `bun run test`.

## Cursor task

Prepare this project for Vercel, preserving the current landing page, approved copy, colors, typography, mobile layout, illustrative pass/fail loop, pause/play control, and reduced-motion behavior. Keep TanStack Router and the existing route structure.

The current `vite.config.ts` imports `@lovable.dev/vite-tanstack-config`, and the existing deployment setup targets Cloudflare Workers through Nitro. This archive is a source handoff, not a verified Vercel deployment. Inspect the installed framework versions and replace or adapt the platform-specific build/deployment configuration for Vercel using the current supported TanStack Start/Nitro setup. Review the platform error-reporting helpers in `src/lib/lovable-error-reporting.ts` and `src/lib/error-capture.ts` as part of the portability work.

Run dependency installation, tests and a production build. Verify the page, navigation, email links, animations and mobile layout in the target environment before deploying. Set canonical and social URL metadata to the actual production URL once known. Do not connect a domain or deploy until the owner approves.

## Export contents

Includes application source, public assets, package manifest, Bun lockfile, TypeScript/Vite/test configuration and README. Excludes dependencies, generated build output, repository history, private environment files and internal Lovable planning notes.

Source commit: `06c5398bba58665b0760ba93e6373f6e85de59f8`
