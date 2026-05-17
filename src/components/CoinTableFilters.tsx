"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export default function CoinTableFilters() {
  const router = useRouter();
  const params = useSearchParams();

  const update = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(params.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      router.push(`?${next.toString()}`, { scroll: false });
    },
    [params, router]
  );

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="search"
        placeholder="Search coin..."
        defaultValue={params.get("search") ?? ""}
        onChange={(e) => update("search", e.target.value)}
        className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 sm:w-64"
      />
      <div className="flex items-center gap-2 text-sm">
        <span className="text-zinc-500">Sort by</span>
        <select
          value={params.get("sort") ?? "market_cap"}
          onChange={(e) => update("sort", e.target.value)}
          className="h-9 rounded-lg border border-zinc-200 bg-white px-2 dark:border-zinc-700 dark:bg-zinc-900"
        >
          <option value="market_cap">Market Cap</option>
          <option value="current_price">Price</option>
          <option value="total_volume">Volume</option>
          <option value="price_change_percentage_24h">24h Change</option>
        </select>
        <select
          value={params.get("order") ?? "desc"}
          onChange={(e) => update("order", e.target.value)}
          className="h-9 rounded-lg border border-zinc-200 bg-white px-2 dark:border-zinc-700 dark:bg-zinc-900"
        >
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>
    </div>
  );
}
