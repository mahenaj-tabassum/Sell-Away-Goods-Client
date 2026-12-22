"use client";

import { useEffect, useRef } from "react";
import ListingCard from "@/components/Listings/ListingCard";
import { useWishlist } from "@/components/Shared/WishlistProvider";
import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import PaginationBar from "@/components/Shared/PaginationBar";
import { ListingGridSkeleton } from "@/components/Shared/Skeletons";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { cn } from "@/lib/utils";
import { getWishlist } from "@/services/wishlist";

export default function WishlistGrid() {
  const { searchParams: sp } = useQueryParams();
  const page = Math.max(1, Number(sp.get("page")) || 1);
  const q = useApiQuery(`wishlist:${page}`, () => getWishlist(page));
  const { isSaved } = useWishlist();

  // hide a card as soon as its heart is un-saved (but not before the provider has loaded)
  const everSaved = useRef(new Set<string>());
  useEffect(() => {
    q.data?.listings.forEach(
      (l) => isSaved(l._id) && everSaved.current.add(l._id),
    );
  });

  if (q.loading && !q.data) return <ListingGridSkeleton count={6} />;
  if (!q.data) return <ErrorState message={q.error} onRetry={q.refetch} />;

  const items = q.data.listings.filter(
    (l) => !(everSaved.current.has(l._id) && !isSaved(l._id)),
  );
  if (items.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        description="Tap the heart on any listing to save it here for later."
        action={{ label: "Browse listings", href: "/browse" }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div
        className={cn(
          "grid gap-5 sm:grid-cols-2 xl:grid-cols-3",
          q.loading && "opacity-60",
        )}
      >
        {items.map((l) => (
          <div key={l._id} className="relative h-full">
            <div
              className={cn(
                "h-full",
                l.isAvailable === false && "opacity-60 grayscale",
              )}
            >
              <ListingCard listing={l} />
            </div>
            {l.isAvailable === false && (
              <span className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 rounded-lg bg-foreground/85 px-3 py-1.5 text-center text-sm font-semibold text-background">
                No longer available
              </span>
            )}
          </div>
        ))}
      </div>
      {q.data.meta && <PaginationBar meta={q.data.meta} />}
    </div>
  );
}
