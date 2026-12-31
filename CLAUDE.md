# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A personal single-page showcase site for a Niels's Xpeng L03 AWD Performance Ultra (Phantom Purple / Light Gray). Fan site, not affiliated with Xpeng. Built by an autonomous agent (`mr-vibecoder[bot]`), self-hosted via Docker Compose on the VPS (`xpeng-l03.macjuu.com`), meant to be continued by Claude Code and/or opencode.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (also the type-check gate — no separate `tsc`/test script exists)
npm run lint      # eslint . (next/core-web-vitals + next/typescript configs)
npm run fetch:youtube  # refresh src/content/youtube-generated.json
```

There is no test suite. Treat `npm run build` as the correctness check after content or component changes, and `npm run lint` before committing.

## Architecture

Next.js 15 App Router, one consolidated route (`/`) plus a `/research` redirect, no server-side data fetching — everything renders from two static content modules.

- **`src/content/car.ts`** is the single source of truth for all car facts (specs, colors, hero stats, images). It's a plain typed object (`Fact`, `Section`, `ColorOption`), not fetched from anywhere. To add content: push a `Fact` into an existing section's `facts` array, or add a new `Section` to `sections` — the page renders both automatically via `page.tsx`'s `.map()` over `car.sections`.
- **`src/content/research.ts`** holds the research content on the same page: `news` (newest 10 only), `specsByMarket` (filterable `MarketSpecs`), `reviews` (filterable/expandable `Reviews`), `rumors` and `sources`. No market-sentiment block, no design/electronics duplicates — those facts live in `car.ts`.
- **`src/app/page.tsx`** composes the page: fixed full-viewport hero background (`Hero`, pinned behind the scroll) → `main` panel with `ColorSwatches` → one `SpecSection` per entry in `car.sections` → `NewsSection` → `MarketSpecs` → `Reviews` → `Rumors` → `YoutubeSection` → `SiteFooter`. `ThemeToggle` floats top-right.
- **Theming**: `next-themes` (`attribute="class"`, default dark, system-aware) via `src/components/theme-provider.tsx`. Design tokens are CSS variables in `src/app/globals.css` with a `.dark` override, exposed to Tailwind v4 through `@theme inline` (`background`, `foreground`, `card`, `muted`, `muted-foreground`, `border`, `accent`, `accent-foreground`, `accent-soft`). `@custom-variant dark` is class-based. Phantom purple is the accent color in both themes.
- **UI primitives**: Radix Accordion (`Reviews`), lucide-react icons, shadcn-style utility classes. Tailwind v4 has no `tailwind.config.*`.
- **Path alias**: `@/*` → `src/*` (see `tsconfig.json`).

## Known state / gotchas

- `src/app/layout.tsx` metadata (title/description) and the README hardcode car specs that also live in `car.ts`; keep them in sync by hand if specs change.
- The research hero street photo is the page background (`car.images.background`); other photography lives in `public/images/` and renders via `next/image` / the `Lightbox` client wrapper.
- Deploy: push to `main`, then on the VPS run `git pull && docker compose up -d --build` in `~/projects/xpeng-l03-showcase` (no build on the VPS host outside Docker).
