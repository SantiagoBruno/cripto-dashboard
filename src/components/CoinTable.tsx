"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Coin } from "@/types/coin";
import { formatPrice, formatMarketCap, formatPercent } from "@/lib/formatters";

type SortKey = "market_cap" | "current_price" | "price_change_percentage_24h" | "total_volume";

interface Props {
  coins: Coin[];
}

export default function CoinTable({ coins }: Props) {
  const params = useSearchParams();
  const search = params.get("search")?.toLowerCase() ?? "";
  const sort = (params.get("sort") ?? "market_cap") as SortKey;
  const order = params.get("order") ?? "desc";

  const filtered = useMemo(() => {
    let list = search
      ? coins.filter(
          (c) =>
            c.name.toLowerCase().includes(search) ||
            c.symbol.toLowerCase().includes(search)
        )
      : coins;

    list = [...list].sort((a, b) => {
      const av = a[sort] ?? -Infinity;
      const bv = b[sort] ?? -Infinity;
      return order === "asc"
        ? (av as number) - (bv as number)
        : (bv as number) - (av as number);
    });

    return list;
  }, [coins, search, sort, order]);

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
            <th className="px-4 py-3 font-medium">#</th>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 text-right font-medium">Price</th>
            <th className="px-4 py-3 text-right font-medium">24h</th>
            <th className="px-4 py-3 text-right font-medium">Market Cap</th>
            <th className="px-4 py-3 text-right font-medium">Volume 24h</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((coin) => {
            const change = coin.price_change_percentage_24h;
            return (
              <tr
                key={coin.id}
                className="border-b border-zinc-100 bg-white transition-colors last:border-0 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-black dark:hover:bg-zinc-900"
              >
                <td className="px-4 py-3 text-zinc-400">{coin.market_cap_rank}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/coins/${coin.id}`}
                    className="flex items-center gap-2 hover:underline"
                  >
                    <Image
                      src={coin.image}
                      alt={coin.name}
                      width={20}
                      height={20}
                      className="rounded-full"
                    />
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {coin.name}
                    </span>
                    <span className="text-xs uppercase text-zinc-400">{coin.symbol}</span>
                  </Link>
                </td>
                <td className="px-4 py-3 text-right font-mono">
                  {formatPrice(coin.current_price)}
                </td>
                <td
                  className={`px-4 py-3 text-right font-mono ${
                    change == null
                      ? "text-zinc-400"
                      : change >= 0
                      ? "text-emerald-500"
                      : "text-red-500"
                  }`}
                >
                  {change == null ? "—" : formatPercent(change)}
                </td>
                <td className="px-4 py-3 text-right text-zinc-600 dark:text-zinc-400">
                  {formatMarketCap(coin.market_cap)}
                </td>
                <td className="px-4 py-3 text-right text-zinc-600 dark:text-zinc-400">
                  {formatMarketCap(coin.total_volume)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-zinc-400">No coins match your search.</p>
      )}
    </div>
  );
}
