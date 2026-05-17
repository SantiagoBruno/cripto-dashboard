# Crypto Dashboard

Dashboard de criptomoedas construído com Next.js 14 + TypeScript. Consome a [API pública do CoinGecko](https://docs.coingecko.com/reference/introduction) sem necessidade de chave.

## Funcionalidades

- Tabela com as top 50 moedas por market cap (preço, variação 24h, volume)
- Busca e ordenação via URL search params
- Cards com resumo global: total market cap, volume 24h, dominância do BTC
- Página de detalhe com gráfico histórico de preço (Recharts)

## Stack

- [Next.js 16](https://nextjs.org) — App Router, Server Components, SSR
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org) — gráfico de preço histórico
- [Vitest](https://vitest.dev) + [React Testing Library](https://testing-library.com) — testes automatizados

## Instalação

```bash
npm install
```

## Comandos

```bash
npm run dev           # servidor de desenvolvimento em localhost:3000
npm run build         # build de produção
npm run start         # servidor de produção
npm run lint          # ESLint
npm run type-check    # checagem de tipos sem emitir arquivos
npm run test          # Vitest em modo watch
npm run test:run      # Vitest one-shot
npm run test:coverage # Vitest com relatório de cobertura (v8)
```

## Estrutura

```
src/
  app/
    page.tsx              # home — busca as top 50 moedas (Server Component)
    coins/[id]/page.tsx   # detalhe da moeda (Server Component)
  components/
    CoinTable.tsx         # tabela com ordenação
    CoinTableFilters.tsx  # busca e controles de sort (Client Component)
    PriceChart.tsx        # gráfico de preço histórico (Client Component)
    SummaryCards.tsx      # cards de resumo global
  lib/
    api.ts                # funções de fetch para o CoinGecko
    formatters.ts         # helpers de formatação (moeda, percentual, compacto)
  types/
    coin.ts               # interfaces TypeScript compartilhadas
```

## Testes

41 testes cobrindo `lib/formatters`, `lib/api`, `CoinTable`, `CoinTableFilters` e `SummaryCards`. O relatório HTML de cobertura é gerado em `coverage/` ao rodar `npm run test:coverage`.

`PriceChart` não possui testes unitários pois o `ResponsiveContainer` do Recharts depende de APIs de layout (`ResizeObserver`, `getBoundingClientRect`) não implementadas pelo jsdom.
