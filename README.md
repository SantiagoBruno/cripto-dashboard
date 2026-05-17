# Crypto Dashboard

A study project to explore **Next.js** (App Router, Server Components, SSR) and **Vitest** (unit and component testing with React Testing Library).

The application domain is a crypto dashboard that consumes the [CoinGecko public API](https://docs.coingecko.com/reference/introduction) — no API key required.

## Features

- Table with the top 50 coins by market cap (price, 24h change, volume)
- Search and sorting via URL search params
- Global summary cards: total market cap, 24h volume, BTC dominance
- Detail page with a historical price chart (Recharts)

## Stack

- [Next.js 16](https://nextjs.org) — App Router, Server Components, SSR
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org) — historical price chart
- [Vitest](https://vitest.dev) + [React Testing Library](https://testing-library.com) — automated tests

## Installation

```bash
npm install
```

## Commands

```bash
npm run dev           # start dev server at localhost:3000
npm run build         # production build
npm run start         # start production server
npm run lint          # ESLint
npm run type-check    # type check without emitting files
npm run test          # Vitest in watch mode
npm run test:run      # Vitest one-shot
npm run test:coverage # Vitest with v8 coverage report
```

## Structure

```
src/
  app/
    page.tsx              # home — fetches top 50 coins (Server Component)
    coins/[id]/page.tsx   # coin detail page (Server Component)
  components/
    CoinTable.tsx         # table with sorting
    CoinTableFilters.tsx  # search and sort controls (Client Component)
    PriceChart.tsx        # historical price chart (Client Component)
    SummaryCards.tsx      # global summary cards
  lib/
    api.ts                # CoinGecko fetch functions
    formatters.ts         # formatting helpers (currency, percent, compact)
  types/
    coin.ts               # shared TypeScript interfaces
```

## Tests

41 tests covering `lib/formatters`, `lib/api`, `CoinTable`, `CoinTableFilters`, and `SummaryCards`. An HTML coverage report is generated under `coverage/` when running `npm run test:coverage`.

`PriceChart` has no unit tests because `ResponsiveContainer` from Recharts relies on layout APIs (`ResizeObserver`, `getBoundingClientRect`) that jsdom does not implement.
