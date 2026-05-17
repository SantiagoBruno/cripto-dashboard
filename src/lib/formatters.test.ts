import { describe, it, expect } from "vitest";
import { formatPrice, formatMarketCap, formatPercent } from "./formatters";

describe("formatPrice", () => {
  it("formats zero", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });

  it("formats a typical price with thousands separator", () => {
    expect(formatPrice(50000)).toBe("$50,000.00");
  });

  it("formats a price with cents", () => {
    expect(formatPrice(1234.56)).toBe("$1,234.56");
  });
});

describe("formatMarketCap", () => {
  it("formats thousands as K", () => {
    expect(formatMarketCap(500_000)).toBe("$500K");
  });

  it("formats millions as M", () => {
    expect(formatMarketCap(1_000_000)).toBe("$1M");
  });

  it("formats billions with up to 2 decimals", () => {
    expect(formatMarketCap(1_234_567_890)).toBe("$1.23B");
  });

  it("formats trillions", () => {
    expect(formatMarketCap(2_000_000_000_000)).toBe("$2T");
  });
});

describe("formatPercent", () => {
  it("prefixes positive values with +", () => {
    expect(formatPercent(2.5)).toBe("+2.50%");
  });

  it("prefixes negative values with -", () => {
    expect(formatPercent(-1.2)).toBe("-1.20%");
  });

  it("shows no sign for zero", () => {
    expect(formatPercent(0)).toBe("0.00%");
  });

  it("always shows two decimal places", () => {
    expect(formatPercent(5)).toBe("+5.00%");
  });
});
