import Link from "next/link";
import Image from "next/image";
import { getCoinDetail, getCoinHistory } from "@/lib/api";
import PriceChart from "@/components/PriceChart";
import { formatPrice, formatMarketCap, formatPercent } from "@/lib/formatters";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function CoinDetailPage({ params }: Props) {
  const { id } = await params;
  const [coin, history] = await Promise.all([getCoinDetail(id), getCoinHistory(id, 30)]);
  const md = coin.market_data;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <Link
        href="/"
        className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
      >
        ← Back
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <Image src={coin.image.large} alt={coin.name} width={48} height={48} />
        <div>
          <div className="flex items-baseline gap-2">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{coin.name}</h1>
            <span className="text-sm uppercase text-zinc-400">{coin.symbol}</span>
          </div>
          <span className="text-xs text-zinc-400">Rank #{coin.market_cap_rank}</span>
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          {formatPrice(md.current_price.usd)}
        </span>
        {md.price_change_percentage_24h != null && (
          <span
            className={`text-sm font-medium ${
              md.price_change_percentage_24h >= 0 ? "text-emerald-500" : "text-red-500"
            }`}
          >
            {formatPercent(md.price_change_percentage_24h)} (24h)
          </span>
        )}
      </div>

      <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-zinc-500">
          Price — Last 30 days
        </p>
        <PriceChart data={history} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Stat label="Market Cap" value={formatMarketCap(md.market_cap.usd)} />
        <Stat label="Volume 24h" value={formatMarketCap(md.total_volume.usd)} />
        <Stat label="ATH" value={formatPrice(md.ath.usd)} />
        <Stat
          label="ATH Change"
          value={formatPercent(md.ath_change_percentage.usd)}
          positive={md.ath_change_percentage.usd >= 0}
        />
        <Stat
          label="7d Change"
          value={md.price_change_percentage_7d != null ? formatPercent(md.price_change_percentage_7d) : "—"}
          positive={md.price_change_percentage_7d != null ? md.price_change_percentage_7d >= 0 : undefined}
        />
        <Stat
          label="30d Change"
          value={md.price_change_percentage_30d != null ? formatPercent(md.price_change_percentage_30d) : "—"}
          positive={md.price_change_percentage_30d != null ? md.price_change_percentage_30d >= 0 : undefined}
        />
        <Stat
          label="Circulating Supply"
          value={new Intl.NumberFormat("en-US", { notation: "compact" }).format(md.circulating_supply)}
        />
        <Stat
          label="Total Supply"
          value={
            md.total_supply != null
              ? new Intl.NumberFormat("en-US", { notation: "compact" }).format(md.total_supply)
              : "∞"
          }
        />
      </div>
    </main>
  );
}

function Stat({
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
      <p className={`mt-1 font-semibold ${valueClass}`}>{value}</p>
    </div>
  );
}
