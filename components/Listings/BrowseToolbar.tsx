"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import DebouncedInput from "@/components/Shared/DebouncedInput";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useQueryParams } from "@/hooks/useQueryParams";
import type { Meta } from "@/lib/api-shared";
import { countActiveFilters } from "@/lib/listing-options";
import { ctaClass } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";
import ListingFilters from "./ListingFilters";
import ListingSort from "./ListingSort";

type Props = { meta?: Meta; categories?: Category[]; hideCategory?: boolean };

export default function BrowseToolbar({
  meta,
  categories,
  hideCategory,
}: Props) {
  const { searchParams: sp, update } = useQueryParams();
  const [open, setOpen] = useState(false);
  const active = countActiveFilters(sp, hideCategory);

  const from = meta && meta.total > 0 ? (meta.page - 1) * meta.limit + 1 : 0;
  const to = meta ? Math.min(meta.page * meta.limit, meta.total) : 0;

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-muted-foreground" />
        <DebouncedInput
          type="search"
          value={sp.get("search") ?? ""}
          onValueChange={(v) => update({ search: v })}
          placeholder="Search by title or description…"
          aria-label="Search listings"
          className="h-12 rounded-full border-primary bg-card pl-11 text-base md:text-base"
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {meta ? (
            meta.total > 0 ? (
              <>
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {from}–{to}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-foreground">
                  {meta.total}
                </span>{" "}
                listings
              </>
            ) : (
              "No listings found"
            )
          ) : null}
        </p>

        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="h-10 cursor-pointer gap-2 rounded-lg lg:hidden"
              >
                <SlidersHorizontal /> Filters
                {active > 0 && (
                  <span className="grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground">
                    {active}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-[320px] max-w-[88vw] gap-0 p-0"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>Filter the listings</SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto p-5 pt-10">
                <ListingFilters
                  categories={categories}
                  hideCategory={hideCategory}
                />
              </div>
              <div className="border-t p-4">
                <Button
                  onClick={() => setOpen(false)}
                  className={cn(ctaClass, "w-full cursor-pointer")}
                >
                  Show {meta?.total ?? ""} results
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          <ListingSort />
        </div>
      </div>
    </div>
  );
}
