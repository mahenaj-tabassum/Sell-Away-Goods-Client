"use client";

import { X } from "lucide-react";
import { useQueryParams } from "@/hooks/useQueryParams";
import { CONDITION_OPTIONS, FILTER_KEYS } from "@/lib/listing-options";
import { formatPrice } from "@/lib/utils";
import type { Category } from "@/types/category";

export default function ActiveFilters({
  categories = [],
  hideCategory,
}: {
  categories?: Category[];
  hideCategory?: boolean;
}) {
  const { searchParams: sp, update, clear } = useQueryParams();

  const chips: { id: string; label: string; remove: () => void }[] = [];

  const search = sp.get("search");
  if (search)
    chips.push({
      id: "search",
      label: `“${search}”`,
      remove: () => update({ search: null }),
    });

  const category = sp.get("category");
  if (category && !hideCategory) {
    const name = categories.find((c) => c.slug === category)?.name ?? category;
    chips.push({
      id: "category",
      label: name,
      remove: () => update({ category: null }),
    });
  }

  const conditions = (sp.get("condition") ?? "").split(",").filter(Boolean);
  conditions.forEach((c) =>
    chips.push({
      id: `cond-${c}`,
      label: CONDITION_OPTIONS.find((o) => o.value === c)?.label ?? c,
      remove: () => update({ condition: conditions.filter((x) => x !== c) }),
    }),
  );

  const min = sp.get("minPrice");
  const max = sp.get("maxPrice");
  if (min || max) {
    chips.push({
      id: "price",
      label: `${min ? formatPrice(Number(min)) : "৳0"} – ${max ? formatPrice(Number(max)) : "any"}`,
      remove: () => update({ minPrice: null, maxPrice: null }),
    });
  }

  const location = sp.get("location");
  if (location)
    chips.push({
      id: "location",
      label: location,
      remove: () => update({ location: null }),
    });

  if (chips.length === 0) return null;

  return (
    <ul
      className="flex flex-wrap items-center gap-2"
      aria-label="Active filters"
    >
      {chips.map((c) => (
        <li key={c.id}>
          <button
            type="button"
            onClick={c.remove}
            aria-label={`Remove filter ${c.label}`}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/30 bg-accent px-3 py-1 text-sm font-medium transition-colors hover:border-primary"
          >
            {c.label}
            <X className="size-3.5" />
          </button>
        </li>
      ))}
      <li>
        <button
          type="button"
          onClick={() =>
            clear(
              FILTER_KEYS.filter((k) => !(hideCategory && k === "category")),
            )
          }
          className="cursor-pointer px-2 text-sm font-semibold text-primary hover:underline"
        >
          Clear all
        </button>
      </li>
    </ul>
  );
}
