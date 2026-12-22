"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQueryParams } from "@/hooks/useQueryParams";
import { SORT_OPTIONS } from "@/lib/listing-options";

export default function ListingSort() {
  const { searchParams, update } = useQueryParams();

  return (
    <Select
      value={searchParams.get("sort") ?? "newest"}
      onValueChange={(v) => update({ sort: v === "newest" ? null : v })}
    >
      <SelectTrigger
        aria-label="Sort listings"
        className="h-10 w-48 rounded-lg bg-card"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="end">
        {SORT_OPTIONS.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
