"use client";

import { format, parse } from "date-fns";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const compact = (n: number) =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(n);
const monthLabel = (m: string) => {
  try {
    return format(parse(m, "yyyy-MM", new Date()), "MMM yy");
  } catch {
    return m;
  }
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* listings + orders (bars) and revenue (line) per month */
const activityConfig = {
  listings: { label: "Listings", color: "var(--chart-1)" },
  orders: { label: "Orders", color: "var(--chart-3)" },
  revenue: { label: "Revenue (৳)", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function ActivityChart({
  data,
}: {
  data: { month: string; listings: number; orders: number; revenue: number }[];
}) {
  const rows = data.map((d) => ({ ...d, label: monthLabel(d.month) }));
  return (
    <ChartContainer config={activityConfig} className="aspect-auto h-72 w-full">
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
          yAxisId="cnt"
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          width={32}
        />
        <YAxis
          yAxisId="rev"
          orientation="right"
          tickLine={false}
          axisLine={false}
          width={44}
          tickFormatter={compact}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar
          yAxisId="cnt"
          dataKey="listings"
          fill="var(--color-listings)"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          yAxisId="cnt"
          dataKey="orders"
          fill="var(--color-orders)"
          radius={[4, 4, 0, 0]}
        />
        <Line
          yAxisId="rev"
          dataKey="revenue"
          type="monotone"
          stroke="var(--color-revenue)"
          strokeWidth={2}
          dot={false}
        />
      </ComposedChart>
    </ChartContainer>
  );
}

/* any status distribution */
const PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];
const KNOWN: Record<string, string> = {
  pending: "var(--chart-2)",
  approved: "var(--chart-1)",
  active: "var(--chart-3)",
  sold: "var(--chart-4)",
  rejected: "var(--destructive)",
  confirmed: "var(--chart-1)",
  shipped: "var(--chart-4)",
  delivered: "var(--chart-3)",
  cancelled: "var(--destructive)",
  refunded: "var(--chart-5)",
};

export function DistributionDonut({
  data,
}: {
  data: { status: string; count: number }[];
}) {
  const rows = data.map((d, i) => ({
    ...d,
    fill: KNOWN[d.status] ?? PALETTE[i % PALETTE.length],
  }));
  const config: ChartConfig = Object.fromEntries(
    rows.map((r) => [r.status, { label: cap(r.status), color: r.fill }]),
  );
  const total = rows.reduce((n, r) => n + r.count, 0);

  return (
    <div className="space-y-4">
      <ChartContainer config={config} className="mx-auto aspect-square h-48">
        <PieChart>
          <ChartTooltip
            content={<ChartTooltipContent hideLabel nameKey="status" />}
          />
          <Pie
            data={rows}
            dataKey="count"
            nameKey="status"
            innerRadius={50}
            outerRadius={80}
            strokeWidth={2}
          />
        </PieChart>
      </ChartContainer>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
        {rows.map((r) => (
          <li key={r.status} className="flex items-center gap-2">
            <span
              className="size-2.5 rounded-sm"
              style={{ background: r.fill }}
            />
            <span className="text-muted-foreground">{cap(r.status)}</span>
            <span className="ml-auto font-semibold">{r.count}</span>
          </li>
        ))}
        <li className="col-span-2 border-t pt-1.5 text-xs text-muted-foreground">
          Total: {total}
        </li>
      </ul>
    </div>
  );
}

/* popular categories: horizontal bars */
const catConfig = {
  count: { label: "Listings", color: "var(--chart-1)" },
} satisfies ChartConfig;

export function CategoryBars({
  data,
}: {
  data: { name: string; count: number }[];
}) {
  return (
    <ChartContainer
      config={catConfig}
      className="aspect-auto w-full"
      style={{ height: Math.max(180, data.length * 44) }}
    >
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
        <CartesianGrid horizontal={false} />
        <YAxis
          dataKey="name"
          type="category"
          width={96}
          tickLine={false}
          axisLine={false}
        />
        <XAxis type="number" allowDecimals={false} hide />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Bar dataKey="count" fill="var(--color-count)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}

/* seller application trend */
const appConfig = {
  submitted: { label: "Submitted", color: "var(--chart-2)" },
  approved: { label: "Approved", color: "var(--chart-1)" },
  rejected: { label: "Rejected", color: "var(--destructive)" },
} satisfies ChartConfig;

export function ApplicationTrendChart({
  data,
}: {
  data: {
    month: string;
    submitted: number;
    approved: number;
    rejected: number;
  }[];
}) {
  const rows = data.map((d) => ({ ...d, label: monthLabel(d.month) }));
  return (
    <ChartContainer config={appConfig} className="aspect-auto h-64 w-full">
      <BarChart data={rows} margin={{ left: 4, right: 4, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={16}
        />
        <YAxis
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          width={28}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar
          dataKey="submitted"
          fill="var(--color-submitted)"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="approved"
          fill="var(--color-approved)"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="rejected"
          fill="var(--color-rejected)"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ChartContainer>
  );
}
