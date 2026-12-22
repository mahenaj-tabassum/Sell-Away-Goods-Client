"use client";

import Link from "next/link";
import ReviewsSkeleton from "@/components/Reviews/ReviewsSkeleton";
import StarRating from "@/components/Reviews/StarRating";
import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import FilterSelect from "@/components/Shared/FilterSelect";
import PaginationBar from "@/components/Shared/PaginationBar";
import { Card } from "@/components/ui/card";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { asObj, fmtDate, refId } from "@/lib/order-utils";
import { cn } from "@/lib/utils";
import { getMyReviews } from "@/services/my-reviews";

const RATINGS = [
  { value: "all", label: "All ratings" },
  ...[5, 4, 3, 2, 1].map((n) => ({
    value: String(n),
    label: `${n} star${n > 1 ? "s" : ""}`,
  })),
];
const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "highest", label: "Highest rating" },
  { value: "lowest", label: "Lowest rating" },
];

export default function MyReviews() {
  const { searchParams: sp, update } = useQueryParams();
  const rating = sp.get("rating") ?? "all";
  const sort = sp.get("sort") ?? "newest";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const q = useApiQuery(`my-reviews:${rating}:${sort}:${page}`, () =>
    getMyReviews({
      rating: rating === "all" ? undefined : rating,
      sort: sort === "newest" ? undefined : sort,
      page,
      limit: 10,
    }),
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <FilterSelect
          label="Filter by rating"
          value={rating}
          options={RATINGS}
          onChange={(v) => update({ rating: v === "all" ? null : v })}
        />
        <FilterSelect
          label="Sort reviews"
          value={sort}
          options={SORTS}
          onChange={(v) => update({ sort: v === "newest" ? null : v })}
        />
      </div>

      {q.loading && !q.data ? (
        <ReviewsSkeleton />
      ) : q.error && !q.data ? (
        <ErrorState message={q.error} onRetry={q.refetch} />
      ) : !q.data || q.data.reviews.length === 0 ? (
        <EmptyState
          title={
            rating !== "all"
              ? "No reviews with this rating"
              : "You haven't reviewed anything yet"
          }
          description="You can review an order after it is delivered. Open the order and choose “Leave a review”."
          action={{
            label: "View delivered orders",
            href: "/dashboard/user/orders?status=delivered",
          }}
        />
      ) : (
        <ul
          className={cn(
            "space-y-3 transition-opacity",
            q.loading && "opacity-60",
          )}
        >
          {q.data.reviews.map((r) => {
            const l = asObj(r.listing) ?? asObj(r.listingId);
            const s = asObj(r.seller) ?? asObj(r.sellerId);
            const lid = refId(r.listing) ?? refId(r.listingId);
            return (
              <li key={r._id}>
                <Card className="gap-2 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      {lid ? (
                        <Link
                          href={`/listings/${lid}`}
                          className="truncate font-semibold hover:text-primary"
                        >
                          {l?.title ?? "Listing"}
                        </Link>
                      ) : (
                        <p className="truncate font-semibold">
                          {l?.title ?? "Listing"}
                        </p>
                      )}
                      {s?.name && (
                        <p className="text-xs text-muted-foreground">
                          Seller: {s.name}
                        </p>
                      )}
                    </div>
                    <StarRating value={r.rating} size="md" />
                  </div>
                  {r.comment && (
                    <p className="text-pretty text-sm text-muted-foreground">
                      {r.comment}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {fmtDate(r.createdAt)}
                  </p>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      {q.data?.meta && <PaginationBar meta={q.data.meta} />}
    </div>
  );
}
