# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Crypto dashboard built with **Next.js 14 + TypeScript**. Two main routes:
- `/` — table with top 50 coins (price, 24h change, market cap) + global summary cards (total market cap, BTC dominance)
- `/coins/[id]` — historical price chart + detailed stats for a single coin

Data source: [CoinGecko public API](https://docs.coingecko.com/reference/introduction) (no API key required for basic endpoints).

## Commands

```bash
npm run dev           # start dev server (localhost:3000)
npm run build         # production build
npm run start         # start production server
npm run lint          # ESLint
npm run type-check    # tsc --noEmit
npm run test          # Vitest in watch mode
npm run test:run      # Vitest one-shot
npm run test:coverage # Vitest with v8 coverage report
```

## Architecture

### Data Fetching

Use Next.js **Server Components** for the initial data fetch (SSR). Client components handle interactivity (search filter, sort). Keep API calls in `lib/api.ts` — never call CoinGecko directly from components.

Key endpoints:
- `GET /coins/markets` — top 50 list with price/change/market cap
- `GET /coins/{id}/market_chart` — historical OHLC for the detail page
- `GET /global` — global market cap and BTC dominance

### State & Filtering

Filters (search, sort column, sort direction) live in URL search params (`useSearchParams` / `useRouter`). This keeps state shareable via URL and avoids lifting state manually.

### Charting

Use **Recharts** for the historical price chart on `/coins/[id]`. The chart must be a Client Component (`"use client"`).

### Folder Conventions

```
app/
  page.tsx              # home — server component, fetches top 50
  coins/[id]/page.tsx   # detail — server component, fetches coin data
components/
  CoinTable.tsx         # table with sorting; receives data as props
  CoinTableFilters.tsx  # client component — search + sort controls
  PriceChart.tsx        # client component — Recharts wrapper
  SummaryCards.tsx      # global market cap / BTC dominance cards
lib/
  api.ts                # all CoinGecko fetch functions
  formatters.ts         # currency, percentage, large number formatting
types/
  coin.ts               # shared TypeScript interfaces
```

### Testing

Stack: **Vitest** + **React Testing Library** + **jsdom**. Config in `vitest.config.ts`; global setup in `src/test/setup.ts`.

Test files live next to the source file they cover (`foo.test.ts` / `foo.test.tsx`).

What is covered and how:
- `lib/formatters.ts` — pure unit tests, no mocking needed
- `lib/api.ts` — `fetch` is stubbed with `vi.stubGlobal`; tests assert URL construction and data normalization
- `components/SummaryCards.tsx` — rendered with RTL; asserts text content and Tailwind color classes
- `components/CoinTable.tsx` — `next/navigation`, `next/image`, and `next/link` are mocked; tests cover filtering, sorting, null change display, and row color
- `components/CoinTableFilters.tsx` — `useRouter` mock captures `router.push` calls; tests assert that each control updates the URL correctly

`PriceChart.tsx` is intentionally not unit-tested: `ResponsiveContainer` relies on `ResizeObserver` / `getBoundingClientRect` which jsdom does not implement. Cover it with E2E tests (Playwright) if needed.

### Formatting Helpers

All number/currency formatting must go through `lib/formatters.ts`. Use `Intl.NumberFormat` with `currency: 'USD'` and `notation: 'compact'` for market cap values.

## Key Constraints

- CoinGecko free tier has a rate limit of ~10–30 req/min. Add `next: { revalidate: 60 }` to all `fetch()` calls to cache for 60 seconds.
- 24h change values can be `null` from the API — always handle the null case before rendering.
- The `/coins/markets` endpoint returns at most 250 results per page; the top-50 view uses `per_page=50&page=1`.
