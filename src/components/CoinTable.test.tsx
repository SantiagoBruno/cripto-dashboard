import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { useSearchParams } from "next/navigation";
import CoinTable from "./CoinTable";
import { Coin } from "@/types/coin";

vi.mock("next/navigation", () => ({
  useSearchParams: vi.fn(),
  useRouter: vi.fn(() => ({ push: vi.fn() })),
}));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

const mockCoins: Coin[] = [
  {
    id: "bitcoin",
    symbol: "btc",
    name: "Bitcoin",
    image: "https://example.com/btc.png",
    current_price: 50000,
    market_cap: 1_000_000_000_000,
    market_cap_rank: 1,
    total_volume: 30_000_000_000,
    price_change_percentage_24h: 2.5,
    circulating_supply: 19_000_000,
    total_supply: 21_000_000,
    ath: 69000,
    ath_change_percentage: -27.5,
  },
  {
    id: "ethereum",
    symbol: "eth",
    name: "Ethereum",
    image: "https://example.com/eth.png",
    current_price: 3000,
    market_cap: 350_000_000_000,
    market_cap_rank: 2,
    total_volume: 15_000_000_000,
    price_change_percentage_24h: -1.2,
    circulating_supply: 120_000_000,
    total_supply: null,
    ath: 4878,
    ath_change_percentage: -38.5,
  },
  {
    id: "tether",
    symbol: "usdt",
    name: "Tether",
    image: "https://example.com/usdt.png",
    current_price: 1,
    market_cap: 80_000_000_000,
    market_cap_rank: 3,
    total_volume: 50_000_000_000,
    price_change_percentage_24h: null,
    circulating_supply: 80_000_000_000,
    total_supply: null,
    ath: 1.32,
    ath_change_percentage: -24.2,
  },
];

beforeEach(() => {
  vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as never);
});

describe("CoinTable", () => {
  it("renders all coins by default", () => {
    render(<CoinTable coins={mockCoins} />);
    expect(screen.getByText("Bitcoin")).toBeInTheDocument();
    expect(screen.getByText("Ethereum")).toBeInTheDocument();
    expect(screen.getByText("Tether")).toBeInTheDocument();
  });

  it("filters coins by name", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("search=bitcoin") as never
    );
    render(<CoinTable coins={mockCoins} />);
    expect(screen.getByText("Bitcoin")).toBeInTheDocument();
    expect(screen.queryByText("Ethereum")).not.toBeInTheDocument();
  });

  it("filters coins by symbol", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("search=eth") as never
    );
    render(<CoinTable coins={mockCoins} />);
    expect(screen.getByText("Ethereum")).toBeInTheDocument();
    expect(screen.queryByText("Bitcoin")).not.toBeInTheDocument();
  });

  it("shows empty state when no coins match", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("search=dogecoin") as never
    );
    render(<CoinTable coins={mockCoins} />);
    expect(screen.getByText("No coins match your search.")).toBeInTheDocument();
  });

  it("renders — for null 24h change", () => {
    render(<CoinTable coins={mockCoins} />);
    expect(screen.getByText("—")).toBeInTheDocument();
  });

  it("renders positive 24h change in emerald color", () => {
    render(<CoinTable coins={mockCoins} />);
    const cell = screen.getByText("+2.50%").closest("td");
    expect(cell).toHaveClass("text-emerald-500");
  });

  it("renders negative 24h change in red color", () => {
    render(<CoinTable coins={mockCoins} />);
    const cell = screen.getByText("-1.20%").closest("td");
    expect(cell).toHaveClass("text-red-500");
  });

  it("sorts by market cap descending by default (Bitcoin first)", () => {
    render(<CoinTable coins={mockCoins} />);
    const rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveTextContent("Bitcoin");
    expect(rows[2]).toHaveTextContent("Ethereum");
    expect(rows[3]).toHaveTextContent("Tether");
  });

  it("sorts by price ascending when sort=current_price&order=asc", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("sort=current_price&order=asc") as never
    );
    render(<CoinTable coins={mockCoins} />);
    const rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveTextContent("Tether");
    expect(rows[2]).toHaveTextContent("Ethereum");
    expect(rows[3]).toHaveTextContent("Bitcoin");
  });
});
