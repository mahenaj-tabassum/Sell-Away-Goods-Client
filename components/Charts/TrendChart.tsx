"use client";

import { format, parse } from "date-fns";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const config = {
  revenue: { label: "Revenue (৳)", color: "var(--chart-1)" },
  orders: { label: "Orders", color: "var(--chart-2)" },
} satisfies ChartConfig;

const compact = (n: number) =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(n);

export default function TrendChart({
  data,
}: {
  data: { month: string; orders: number; revenue: number }[];
}) {
  const rows = data.map((d) => ({
    ...d,
    label: format(parse(d.month, "yyyy-MM", new Date()), "MMM yy"),
  }));

  return (
    <ChartContainer config={config} className="aspect-auto h-72 w-full">
      <ComposedChart data={rows} margin={{ left: 4, right: 4, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={16}
        />
        <YAxis
          yAxisId="rev"
          tickLine={false}
          axisLine={false}
          width={44}
          tickFormatter={compact}
        />
        <YAxis
          yAxisId="ord"
          orientation="right"
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          width={28}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar
          yAxisId="rev"
          dataKey="revenue"
          fill="var(--color-revenue)"
          radius={[4, 4, 0, 0]}
        />
        <Line
          yAxisId="ord"
          dataKey="orders"
          type="monotone"
          stroke="var(--color-orders)"
          strokeWidth={2}
          dot={false}
        />
      </ComposedChart>
    </ChartContainer>
  );
}
