import { Suspense } from "react";
import { getTopCoins, getGlobalData } from "@/lib/api";
import SummaryCards from "@/components/SummaryCards";
import CoinTable from "@/components/CoinTable";
import CoinTableFilters from "@/components/CoinTableFilters";

export default async function Home() {
  const [coins, globalData] = await Promise.all([getTopCoins(), getGlobalData()]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Crypto Dashboard
      </h1>
      <SummaryCards data={globalData} />
      <div className="mt-8 flex flex-col gap-4">
        <Suspense>
          <CoinTableFilters />
          <CoinTable coins={coins} />
        </Suspense>
      </div>
    </main>
  );
}
