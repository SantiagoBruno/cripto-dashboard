import { describe, it, expect, vi, afterEach } from "vitest";
import { getTopCoins, getCoinDetail, getCoinHistory, getGlobalData } from "./api";

function mockFetch(data: unknown, ok = true) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok,
      status: ok ? 200 : 500,
      statusText: ok ? "OK" : "Internal Server Error",
      json: () => Promise.resolve(data),
    })
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("getTopCoins", () => {
  it("calls the correct URL with default limit of 50", async () => {
    mockFetch([]);
    await getTopCoins();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.stringContaining("per_page=50&page=1"),
      expect.any(Object)
    );
  });

  it("respects a custom limit", async () => {
    mockFetch([]);
    await getTopCoins(10);
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.stringContaining("per_page=10"),
      expect.any(Object)
    );
  });

  it("throws on a non-ok response", async () => {
    mockFetch(null, false);
    await expect(getTopCoins()).rejects.toThrow("CoinGecko API error");
  });
});

describe("getCoinDetail", () => {
  it("calls the correct URL for the given coin id", async () => {
    mockFetch({ id: "bitcoin" });
    await getCoinDetail("bitcoin");
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.stringContaining("/coins/bitcoin"),
      expect.any(Object)
    );
  });
});

describe("getCoinHistory", () => {
  it("normalizes [timestamp, price][] to PricePoint[]", async () => {
    mockFetch({ prices: [[1_700_000_000_000, 35000], [1_700_100_000_000, 36000]] });
    const result = await getCoinHistory("bitcoin");
    expect(result).toEqual([
      { timestamp: 1_700_000_000_000, price: 35000 },
      { timestamp: 1_700_100_000_000, price: 36000 },
    ]);
  });

  it("uses the provided days parameter in the URL", async () => {
    mockFetch({ prices: [] });
    await getCoinHistory("bitcoin", 7);
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.stringContaining("days=7"),
      expect.any(Object)
    );
  });

  it("defaults to 30 days", async () => {
    mockFetch({ prices: [] });
    await getCoinHistory("ethereum");
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.stringContaining("days=30"),
      expect.any(Object)
    );
  });
});

describe("getGlobalData", () => {
  it("unwraps the { data: ... } envelope returned by the API", async () => {
    const globalData = {
      total_market_cap: { usd: 1e12 },
      total_volume: { usd: 1e10 },
      market_cap_percentage: { btc: 45 },
      market_cap_change_percentage_24h_usd: 1.5,
    };
    mockFetch({ data: globalData });
    const result = await getGlobalData();
    expect(result).toEqual(globalData);
  });
});
