# Xpeng L03 Showcase

Personal showcase + research page for an Xpeng L03 AWD Performance Ultra (Phantom Purple / Light Gray). One consolidated page: pinned full-viewport hero background, car specs, the 10 most recent news items, filterable specs by market, filterable/expandable launch reviews, rumors, YouTube uploads and sources. Light/dark theme with Phantom Purple as the accent.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Radix + next-themes.

## Content

- Car facts (specs, colors, images, hero stats) live in `src/content/car.ts` — a single typed object. Add a `Fact` to an existing section's `facts` array or a new `Section` to `sections`; the page re-renders automatically.
- Research content (news, specs by market, reviews, rumors, sources) lives in `src/content/research.ts`.
- `/research` permanently redirects to `/`.

## Photography

Hero and interior imagery in `public/images/` are official Xpeng product
renders (sourced from xpeng.com), used here for a personal, non-commercial fan
site with credit given in the footer. Xpeng's site carries a
blanket "COPYRIGHT@XPENG INC." notice — no explicit third-party reuse license
was found — so this follows common fan-site norms (attribution + non-commercial
+ "not affiliated" disclaimer) rather than a granted license. Swap or remove
images in `src/content/car.ts` (`car.images`) if that risk tolerance changes.

## Local development

```bash
npm install
npm run dev
```
