"use client";

import { Cell, Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const COLORS: Record<string, string> = {
  pending: "var(--chart-2)",
  approved: "var(--chart-1)",
  active: "var(--chart-3)",
  sold: "var(--chart-4)",
  rejected: "var(--destructive)",
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function StatusDonut({
  data,
}: {
  data: { status: string; count: number }[];
}) {
  const total = data.reduce((n, d) => n + d.count, 0);
  const config: ChartConfig = Object.fromEntries(
    data.map((d) => [
      d.status,
      { label: cap(d.status), color: COLORS[d.status] ?? "var(--chart-5)" },
    ]),
  );

  return (
    <div className="space-y-4">
      <ChartContainer config={config} className="mx-auto aspect-square h-52">
        <PieChart>
          <ChartTooltip
            content={<ChartTooltipContent hideLabel nameKey="status" />}
          />
          <Pie
            data={data}
            dataKey="count"
            nameKey="status"
            innerRadius={54}
            outerRadius={84}
            strokeWidth={2}
          >
            {data.map((d) => (
              <Cell key={d.status} fill={`var(--color-${d.status})`} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
        {data.map((d) => (
          <li key={d.status} className="flex items-center gap-2">
            <span
              className="size-2.5 rounded-sm"
              style={{ background: COLORS[d.status] ?? "var(--chart-5)" }}
            />
            <span className="text-muted-foreground">{cap(d.status)}</span>
            <span className="ml-auto font-semibold">{d.count}</span>
          </li>
        ))}
        <li className="col-span-2 border-t pt-1.5 text-xs text-muted-foreground">
          Total: {total}
        </li>
      </ul>
    </div>
  );
}
