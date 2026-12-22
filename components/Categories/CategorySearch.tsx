"use client";

import { Search } from "lucide-react";
import DebouncedInput from "@/components/Shared/DebouncedInput";
import { useQueryParams } from "@/hooks/useQueryParams";

export default function CategorySearch() {
  const { searchParams, update } = useQueryParams();

  return (
    <div className="relative w-full max-w-sm">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <DebouncedInput
        type="search"
        value={searchParams.get("search") ?? ""}
        onValueChange={(v) => update({ search: v })}
        placeholder="Search categories…"
        aria-label="Search categories"
        className="h-11 rounded-full border-primary bg-card pl-10"
      />
    </div>
  );
}
