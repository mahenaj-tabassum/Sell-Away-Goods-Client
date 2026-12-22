"use client";

import { Input } from "@/components/ui/input";

type Props = {
  from: string;
  to: string;
  onChange: (key: "dateFrom" | "dateTo", value: string | null) => void;
};

export default function DateRangeFilter({ from, to, onChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      <Input
        type="date"
        aria-label="From date"
        value={from}
        max={to || undefined}
        onChange={(e) => onChange("dateFrom", e.target.value || null)}
        className="h-10 w-38 rounded-lg bg-card"
      />
      <span className="text-muted-foreground">–</span>
      <Input
        type="date"
        aria-label="To date"
        value={to}
        min={from || undefined}
        onChange={(e) => onChange("dateTo", e.target.value || null)}
        className="h-10 w-38 rounded-lg bg-card"
      />
    </div>
  );
}
