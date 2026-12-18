# Supermarket Demo

A front-end demo of an online supermarket, built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**.
It is a presentation prop: **not affiliated with or endorsed by any existing Supermarket**, and all products, prices and
orders are fictional. Do not enter real personal or payment details.

## Features
- Home, category browse, search (with suggestions), product pages, favourites
- Trolley drawer, delivery / Click&Collect location picker, login / sign-up (mock)
- Checkout with validation, order confirmation and order history
- Optional analytics hooks (RudderStack, Snowplow) in `src/lib/analytics`

All state (trolley, favourites, user, orders) is stored in the browser's `localStorage`. There is no real backend.

## Getting started
Requires Node.js 20 or later.

```bash
npm install
cp .env.example .env   # optional: add RudderStack values
npm run dev
```

Open http://localhost:8124.

Production build:

```bash
npm run build
npm start
```

## Project layout
| Path | What it holds |
| --- | --- |
| `src/app` | Routes (pages, layout, `/api/suggest`) |
| `src/components` | Header, trolley drawer, modals, product cards, listings |
| `src/lib/data.ts` | Mock catalogue, categories, stores, helpers |
| `src/lib/store.tsx` | React context for trolley, favourites, user, orders |
| `src/lib/analytics` | RudderStack and Snowplow tracking helpers |

## Notes
- Analytics: the Snowplow collector URL is set in `src/lib/analytics/analytics-snowplow.ts`; RudderStack reads `NEXT_PUBLIC_*` variables from `.env`.
- Brand names and the logo wordmark are used only to make the demo recognisable. Remove or replace them before sharing this project publicly.
