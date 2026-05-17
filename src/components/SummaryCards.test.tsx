import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SummaryCards from "./SummaryCards";
import { GlobalData } from "@/types/coin";

const baseData: GlobalData = {
  total_market_cap: { usd: 2_000_000_000_000 },
  total_volume: { usd: 80_000_000_000 },
  market_cap_percentage: { btc: 52.3 },
  market_cap_change_percentage_24h_usd: 1.5,
};

describe("SummaryCards", () => {
  it("renders total market cap label and compact value", () => {
    render(<SummaryCards data={baseData} />);
    expect(screen.getByText("Total Market Cap")).toBeInTheDocument();
    expect(screen.getByText("$2T")).toBeInTheDocument();
  });

  it("renders 24h volume", () => {
    render(<SummaryCards data={baseData} />);
    expect(screen.getByText("24h Volume")).toBeInTheDocument();
    expect(screen.getByText("$80B")).toBeInTheDocument();
  });

  it("renders BTC dominance with one decimal place", () => {
    render(<SummaryCards data={baseData} />);
    expect(screen.getByText("BTC Dominance")).toBeInTheDocument();
    expect(screen.getByText("52.3%")).toBeInTheDocument();
  });

  it("shows positive 24h change in emerald color", () => {
    render(<SummaryCards data={baseData} />);
    const changeValue = screen.getByText("+1.50%");
    expect(changeValue).toHaveClass("text-emerald-500");
  });

  it("shows negative 24h change in red color", () => {
    render(<SummaryCards data={{ ...baseData, market_cap_change_percentage_24h_usd: -2.1 }} />);
    const changeValue = screen.getByText("-2.10%");
    expect(changeValue).toHaveClass("text-red-500");
  });
});
