const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const usdCompact = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 2,
});
const pct = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: "exceptZero",
});

export const formatPrice = (value: number) => usd.format(value);
export const formatMarketCap = (value: number) => usdCompact.format(value);
// value is a raw percentage number (e.g. 2.54 means 2.54%)
export const formatPercent = (value: number) => pct.format(value / 100);
