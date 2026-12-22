"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Trash2 } from "lucide-react";
import StarRating from "@/components/Reviews/StarRating";
import StatCard from "@/components/Dashboard/Shared/StatCard";
import ConfirmDialog from "@/components/Shared/ConfirmDialog";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import FilterSelect from "@/components/Shared/FilterSelect";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/useAction";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { fv, personOf } from "@/lib/admin-utils";
import { asObj, fmtDate, refId } from "@/lib/order-utils";
import { deleteReview, getAdminReviews } from "@/services/admin";
import type { RawReview } from "@/types/admin";
import PersonCell from "./PersonCell";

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

export default function AdminReviews() {
  const { searchParams: sp, update } = useQueryParams();
  const rating = sp.get("rating") ?? "all";
  const sort = sp.get("sort") ?? "newest";
  const search = sp.get("search") ?? "";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const q = useApiQuery(
    `admin-reviews:${[rating, sort, search, page].join(":")}`,
    () =>
      getAdminReviews({
        rating: fv(rating),
        sort: sort === "newest" ? undefined : sort,
        search: search || undefined,
        page,
        limit: 10,
      }),
  );
  const [target, setTarget] = useState<RawReview | null>(null);
  const run = useAction(q.refetch);
  const sum = q.data?.summary;

  const columns: Column<RawReview>[] = [
    {
      key: "reviewer",
      header: "Reviewer",
      cell: (r) => {
        const p = personOf(r.reviewerId as never, r.reviewer as never);
        return (
          <PersonCell
            name={p?.name ?? "Buyer"}
            sub={p?.email}
            image={p?.profileImage}
          />
        );
      },
    },
    {
      key: "seller",
      header: "Seller",
      cell: (r) => (
        <span className="block max-w-32 truncate">
          {personOf(r.sellerId as never, r.seller as never)?.name ?? "—"}
        </span>
      ),
    },
    {
      key: "listing",
      header: "Listing",
      cell: (r) => {
        const l = asObj(r.listingId as never) ?? r.listing;
        const id = refId(r.listingId as never);
        return id ? (
          <Link
            href={`/listings/${id}`}
            className="block max-w-40 truncate text-primary hover:underline"
          >
            {l?.title ?? "Listing"}
          </Link>
        ) : (
          "—"
        );
      },
    },
    {
      key: "rating",
      header: "Rating",
      cell: (r) => <StarRating value={r.rating} />,
    },
    {
      key: "comment",
      header: "Comment",
      cell: (r) => (
        <p className="line-clamp-2 min-w-48 max-w-72 whitespace-normal text-muted-foreground">
          {r.comment || "—"}
        </p>
      ),
    },
    {
      key: "date",
      header: "Date",
      cell: (r) => (
        <span className="text-muted-foreground">{fmtDate(r.createdAt)}</span>
      ),
    },
    {
      key: "action",
      header: <span className="block text-right">Action</span>,
      cell: (r) => (
        <div className="flex justify-end">
          <Button
            size="sm"
            variant="destructive"
            onClick={() => setTarget(r)}
            className="cursor-pointer gap-1.5"
          >
            <Trash2 /> Remove
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {sum && (
        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard
            icon={Star}
            label="Platform average"
            value={sum.totalReviews ? (sum.averageRating ?? 0).toFixed(1) : "—"}
            hint="Out of 5"
          />
          <StatCard
            icon={Star}
            label="Total reviews"
            value={sum.totalReviews ?? 0}
          />
        </div>
      )}

      <DataTable
        columns={columns}
        rows={q.data?.reviews}
        rowKey={(r) => r._id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={980}
        search={{
          value: search,
          onChange: (v) => update({ search: v }),
          placeholder: "Search comments, buyers or sellers…",
        }}
        filters={
          <>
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
          </>
        }
        meta={q.data?.meta}
        empty={{
          title: "No reviews found",
          description: "Buyer reviews appear here after orders are delivered.",
        }}
      />

      <ConfirmDialog
        open={!!target}
        onOpenChange={(o) => !o && setTarget(null)}
        destructive
        title="Remove this review?"
        description="Use this for abusive or fraudulent reviews. The seller's rating is recalculated, and this can't be undone."
        confirmLabel="Remove review"
        onConfirm={run(() => deleteReview(target!._id), "Review removed")}
      />
    </div>
  );
}
