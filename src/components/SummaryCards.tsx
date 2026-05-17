import { GlobalData } from "@/types/coin";
import { formatMarketCap, formatPercent } from "@/lib/formatters";

interface Props {
  data: GlobalData;
}

export default function SummaryCards({ data }: Props) {
  const change = data.market_cap_change_percentage_24h_usd;
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <Card label="Total Market Cap" value={formatMarketCap(data.total_market_cap.usd)} />
      <Card label="24h Volume" value={formatMarketCap(data.total_volume.usd)} />
      <Card label="BTC Dominance" value={`${data.market_cap_percentage.btc.toFixed(1)}%`} />
      <Card
        label="Mkt Cap Change 24h"
        value={formatPercent(change)}
        positive={change >= 0}
      />
    </div>
  );
}

function Card({
  label,
  value,
  positive,
}: {
  label: string;
  value: string;
  positive?: boolean;
}) {
  const valueClass =
    positive === undefined
      ? "text-zinc-900 dark:text-zinc-50"
      : positive
      ? "text-emerald-500"
      : "text-red-500";

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-xs text-zinc-500">{label}</p>
      <p className={`mt-1 text-lg font-semibold ${valueClass}`}>{value}</p>
    </div>
  );
}
