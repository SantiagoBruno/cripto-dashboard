import { Coin, CoinDetail, GlobalData, PricePoint } from "@/types/coin";

const BASE_URL = "https://api.coingecko.com/api/v3";

const defaultOptions: RequestInit = {
  next: { revalidate: 60 },
};

async function fetcher<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { ...defaultOptions, ...options });

  if (!res.ok) {
    throw new Error(`CoinGecko API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export async function getTopCoins(limit = 50): Promise<Coin[]> {
  return fetcher<Coin[]>(
    `/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
  );
}

export async function getCoinDetail(id: string): Promise<CoinDetail> {
  return fetcher<CoinDetail>(
    `/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`
  );
}

// Returns price history as [timestamp, price][] from CoinGecko and normalizes to PricePoint[]
export async function getCoinHistory(
  id: string,
  days: number = 30
): Promise<PricePoint[]> {
  const data = await fetcher<{ prices: [number, number][] }>(
    `/coins/${id}/market_chart?vs_currency=usd&days=${days}`
  );

  return data.prices.map(([timestamp, price]) => ({ timestamp, price }));
}

export async function getGlobalData(): Promise<GlobalData> {
  const data = await fetcher<{ data: GlobalData }>("/global");
  return data.data;
}
