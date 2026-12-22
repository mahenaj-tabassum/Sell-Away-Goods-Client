"use client";

import { MapPin } from "lucide-react";
import DebouncedInput from "@/components/Shared/DebouncedInput";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useQueryParams } from "@/hooks/useQueryParams";
import {
  CONDITION_OPTIONS,
  FILTER_KEYS,
  countActiveFilters,
} from "@/lib/listing-options";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";

type Props = {
  categories?: Category[];
  hideCategory?: boolean;
  className?: string;
};

const heading = "font-heading text-sm font-semibold";

export default function ListingFilters({
  categories = [],
  hideCategory,
  className,
}: Props) {
  const { searchParams: sp, update, clear, isPending } = useQueryParams();

  const category = sp.get("category") ?? "";
  const conditions = (sp.get("condition") ?? "").split(",").filter(Boolean);
  const min = sp.get("minPrice") ?? "";
  const max = sp.get("maxPrice") ?? "";
  const activeCount = countActiveFilters(sp, hideCategory);
  const badRange = min !== "" && max !== "" && Number(min) > Number(max);

  const toggleCondition = (value: string, on: boolean) =>
    update({
      condition: on
        ? [...conditions, value]
        : conditions.filter((c) => c !== value),
    });

  return (
    <div aria-busy={isPending} className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-semibold">Filters</h2>
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              clear(
                FILTER_KEYS.filter((k) => !(hideCategory && k === "category")),
              )
            }
            className="h-8 cursor-pointer px-2 text-primary hover:text-primary"
          >
            Clear all
          </Button>
        )}
      </div>

      {!hideCategory && categories.length > 0 && (
        <section className="space-y-2.5">
          <h3 className={heading}>Category</h3>
          <ul className="space-y-0.5">
            {[
              {
                slug: "",
                name: "All categories",
                listingsCount: undefined as number | undefined,
              },
              ...categories,
            ].map((c) => {
              const active = category === c.slug;
              return (
                <li key={c.slug || "all"}>
                  <button
                    type="button"
                    onClick={() => update({ category: c.slug })}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent",
                      active && "bg-accent font-semibold text-primary",
                    )}
                  >
                    <span className="truncate">{c.name}</span>
                    {c.listingsCount !== undefined && (
                      <span className="text-xs text-muted-foreground">
                        {c.listingsCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="space-y-2.5">
        <h3 className={heading}>Price (৳)</h3>
        <div className="flex items-center gap-2">
          <DebouncedInput
            type="number"
            inputMode="numeric"
            min={0}
            value={min}
            onValueChange={(v) => update({ minPrice: v })}
            placeholder="Min"
            aria-label="Minimum price"
            aria-invalid={badRange}
            className="h-10 rounded-lg"
          />
          <span className="text-muted-foreground">–</span>
          <DebouncedInput
            type="number"
            inputMode="numeric"
            min={0}
            value={max}
            onValueChange={(v) => update({ maxPrice: v })}
            placeholder="Max"
            aria-label="Maximum price"
            aria-invalid={badRange}
            className="h-10 rounded-lg"
          />
        </div>
        {badRange && (
          <p role="alert" className="text-xs text-destructive">
            Minimum price is higher than maximum.
          </p>
        )}
      </section>

      <section className="space-y-2.5">
        <h3 className={heading}>Condition</h3>
        <ul className="space-y-2">
          {CONDITION_OPTIONS.map((c) => (
            <li key={c.value} className="flex items-center gap-2.5">
              <Checkbox
                id={`cond-${c.value}`}
                checked={conditions.includes(c.value)}
                onCheckedChange={(on) => toggleCondition(c.value, on === true)}
              />
              <Label
                htmlFor={`cond-${c.value}`}
                className="cursor-pointer text-sm font-normal"
              >
                {c.label}
              </Label>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2.5">
        <h3 className={heading}>Location</h3>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <DebouncedInput
            value={sp.get("location") ?? ""}
            onValueChange={(v) => update({ location: v })}
            placeholder="e.g. Chattogram"
            aria-label="Location"
            className="h-10 rounded-lg pl-9"
          />
        </div>
      </section>
    </div>
  );
}
