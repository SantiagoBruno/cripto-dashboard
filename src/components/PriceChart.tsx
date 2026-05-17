"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { PricePoint } from "@/types/coin";
import { formatPrice } from "@/lib/formatters";

interface Props {
  data: PricePoint[];
}

export default function PriceChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="timestamp"
          tickFormatter={(ts: number) =>
            new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric" })
          }
          tick={{ fontSize: 11 }}
          minTickGap={40}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(v: number) => formatPrice(v)}
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          width={90}
          domain={["auto", "auto"]}
        />
        <Tooltip
          formatter={(value) => [formatPrice(Number(value)), "Price"]}
          labelFormatter={(ts) =>
            new Date(Number(ts)).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })
          }
        />
        <Area
          type="monotone"
          dataKey="price"
          stroke="#10b981"
          strokeWidth={2}
          fill="url(#priceGradient)"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
