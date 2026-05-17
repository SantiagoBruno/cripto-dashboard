import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { useSearchParams, useRouter } from "next/navigation";
import CoinTableFilters from "./CoinTableFilters";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useSearchParams: vi.fn(),
  useRouter: vi.fn(),
}));

beforeEach(() => {
  mockPush.mockClear();
  vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as never);
  vi.mocked(useRouter).mockReturnValue({ push: mockPush } as never);
});

describe("CoinTableFilters", () => {
  it("populates the search input from the search param", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("search=bitcoin") as never
    );
    render(<CoinTableFilters />);
    expect(screen.getByRole("searchbox")).toHaveValue("bitcoin");
  });

  it("reflects the current sort param in the sort select", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("sort=current_price") as never
    );
    render(<CoinTableFilters />);
    expect(screen.getByDisplayValue("Price")).toBeInTheDocument();
  });

  it("defaults sort select to Market Cap when param is absent", () => {
    render(<CoinTableFilters />);
    expect(screen.getByDisplayValue("Market Cap")).toBeInTheDocument();
  });

  it("reflects the current order param in the order select", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("order=asc") as never
    );
    render(<CoinTableFilters />);
    expect(screen.getByDisplayValue("Asc")).toBeInTheDocument();
  });

  it("calls router.push with the new search value on input change", () => {
    render(<CoinTableFilters />);
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "ethereum" },
    });
    expect(mockPush).toHaveBeenCalledWith("?search=ethereum", { scroll: false });
  });

  it("calls router.push with the new sort value on select change", () => {
    render(<CoinTableFilters />);
    fireEvent.change(screen.getByDisplayValue("Market Cap"), {
      target: { value: "total_volume" },
    });
    expect(mockPush).toHaveBeenCalledWith("?sort=total_volume", { scroll: false });
  });

  it("calls router.push with the new order value on select change", () => {
    render(<CoinTableFilters />);
    fireEvent.change(screen.getByDisplayValue("Desc"), {
      target: { value: "asc" },
    });
    expect(mockPush).toHaveBeenCalledWith("?order=asc", { scroll: false });
  });

  it("removes the search param when the input is cleared", () => {
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams("search=bitcoin") as never
    );
    render(<CoinTableFilters />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "" } });
    expect(mockPush).toHaveBeenCalledWith("?", { scroll: false });
  });
});
