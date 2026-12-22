"use client";

import { useState } from "react";
import { Check, Eye, Star, StarOff, Trash2, X } from "lucide-react";
import { toast } from "react-toastify";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ConfirmDialog from "@/components/Shared/ConfirmDialog";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import FilterSelect from "@/components/Shared/FilterSelect";
import Thumb from "@/components/Shared/Thumb";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/useAction";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { ApiError } from "@/lib/api";
import { fv, withCounts } from "@/lib/admin-utils";
import { fmtDate } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import {
  approveListing,
  featureListing,
  getAdminListings,
  rejectListing,
  removeListing,
  unfeatureListing,
} from "@/services/admin";
import type { AdminListing } from "@/types/admin";
import ListingDrawer, { type ListingActionKind } from "./ListingDrawer";
import RowMenu from "./RowMenu";

const STATUSES = ["pending", "approved", "rejected", "sold", "active"];
const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "views", label: "Most viewed" },
];
const FEATURED = [
  { value: "all", label: "Featured: any" },
  { value: "true", label: "Featured only" },
  { value: "false", label: "Not featured" },
];

export default function AdminListings() {
  const { searchParams: sp, update } = useQueryParams();
  const status = sp.get("status") ?? "pending"; // admins mostly come to approve
  const featured = sp.get("isFeatured") ?? "all";
  const sort = sp.get("sort") ?? "newest";
  const search = sp.get("search") ?? "";
  const sellerId = sp.get("sellerId") ?? "";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const q = useApiQuery(
    `admin-listings:${[status, featured, sort, search, sellerId, page].join(":")}`,
    () =>
      getAdminListings({
        status: fv(status),
        isFeatured: fv(featured),
        sort: sort === "newest" ? undefined : sort,
        search: search || undefined,
        sellerId: sellerId || undefined,
        page,
        limit: 10,
      }),
  );

  const [viewId, setViewId] = useState<string | null>(null);
  const [act, setAct] = useState<{
    kind: "approve" | "reject" | "remove";
    l: AdminListing;
  } | null>(null);
  const run = useAction(q.refetch);

  const choose = (kind: ListingActionKind, l: AdminListing) => {
    setViewId(null);
    if (kind === "feature" || kind === "unfeature") {
      // not destructive: no confirmation
      run(
        () =>
          kind === "feature" ? featureListing(l._id) : unfeatureListing(l._id),
        kind === "feature" ? "Listing featured" : "Listing unfeatured",
      )().catch(() => {});
    } else setAct({ kind, l });
  };

  const columns: Column<AdminListing>[] = [
    {
      key: "listing",
      header: "Listing",
      cell: (l) => (
        <div className="flex items-center gap-3">
          <Thumb src={l.images?.[0]} />
          <div className="min-w-0">
            <p className="flex max-w-56 items-center gap-1.5 truncate font-medium">
              {l.isFeatured && (
                <Star
                  className="size-3.5 shrink-0 fill-sun text-sun"
                  aria-label="Featured"
                />
              )}
              <span className="truncate">{l.title}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              {l.categoryId?.name}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "seller",
      header: "Seller",
      cell: (l) => (
        <span className="block max-w-36 truncate">
          {l.sellerId?.businessName || l.sellerId?.name || "—"}
        </span>
      ),
    },
    {
      key: "price",
      header: "Price",
      cell: (l) => <span className="font-medium">{formatPrice(l.price)}</span>,
    },
    {
      key: "status",
      header: "Status",
      cell: (l) => (
        <StatusBadge
          status={
            l.removalReason || l.isDeleted ? "removed" : (l.status ?? "pending")
          }
        />
      ),
    },
    { key: "views", header: "Views", cell: (l) => l.views },
    {
      key: "date",
      header: "Created",
      cell: (l) => (
        <span className="text-muted-foreground">{fmtDate(l.createdAt)}</span>
      ),
    },
    {
      key: "actions",
      header: <span className="block text-right">Actions</span>,
      cell: (l) => {
        const removed = !!l.removalReason || !!l.isDeleted;
        const st = l.status ?? "pending";
        return (
          <div className="flex items-center justify-end gap-1">
            {st === "pending" && !removed && (
              <Button
                size="sm"
                onClick={() => choose("approve", l)}
                className="cursor-pointer gap-1.5"
              >
                <Check /> Approve
              </Button>
            )}
            <RowMenu
              label={`Actions for ${l.title}`}
              actions={[
                {
                  label: "View details",
                  icon: Eye,
                  onSelect: () => setViewId(l._id),
                },
                {
                  label: "Approve",
                  icon: Check,
                  onSelect: () => choose("approve", l),
                  hidden: removed || st !== "rejected",
                },
                {
                  label: "Reject",
                  icon: X,
                  onSelect: () => choose("reject", l),
                  hidden: removed || st !== "pending",
                },
                {
                  label: "Feature",
                  icon: Star,
                  onSelect: () => choose("feature", l),
                  hidden: removed || st !== "approved" || l.isFeatured,
                },
                {
                  label: "Unfeature",
                  icon: StarOff,
                  onSelect: () => choose("unfeature", l),
                  hidden: removed || !l.isFeatured,
                },
                {
                  label: "Remove listing",
                  icon: Trash2,
                  destructive: true,
                  onSelect: () => choose("remove", l),
                  hidden: removed || st === "sold",
                },
              ]}
            />
          </div>
        );
      },
    },
  ];

  return (
    <>
      {sellerId && (
        <p className="mb-4 flex flex-wrap items-center gap-3 rounded-xl bg-accent px-4 py-3 text-sm">
          Showing listings of one seller.
          <button
            type="button"
            onClick={() => update({ sellerId: null })}
            className="cursor-pointer font-semibold text-primary hover:underline"
          >
            Show all sellers
          </button>
        </p>
      )}

      <DataTable
        columns={columns}
        rows={q.data?.listings}
        rowKey={(l) => l._id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={900}
        search={{
          value: search,
          onChange: (v) => update({ search: v }),
          placeholder: "Search title or seller…",
        }}
        filters={
          <>
            <FilterSelect
              label="Filter by status"
              value={status}
              options={withCounts(STATUSES, q.data?.counts)}
              onChange={(v) => update({ status: v === "pending" ? null : v })}
            />
            <FilterSelect
              label="Filter by featured"
              value={featured}
              options={FEATURED}
              onChange={(v) => update({ isFeatured: v === "all" ? null : v })}
            />
            <FilterSelect
              label="Sort listings"
              value={sort}
              options={SORTS}
              onChange={(v) => update({ sort: v === "newest" ? null : v })}
            />
          </>
        }
        meta={q.data?.meta}
        empty={{
          title:
            status === "pending" && !search
              ? "Nothing waiting for review"
              : "No listings found",
          description: "Try a different status or search.",
        }}
      />

      {viewId && (
        <ListingDrawer
          key={viewId}
          id={viewId}
          onClose={() => setViewId(null)}
          onAction={choose}
        />
      )}

      <ConfirmDialog
        open={act?.kind === "approve"}
        onOpenChange={(o) => !o && setAct(null)}
        title="Approve this listing?"
        description={`“${act?.l.title}” will become visible to everyone, and the seller is notified.`}
        confirmLabel="Approve"
        onConfirm={run(() => approveListing(act!.l._id), "Listing approved")}
      />
      <ConfirmDialog
        open={act?.kind === "reject"}
        onOpenChange={(o) => !o && setAct(null)}
        destructive
        title="Reject this listing?"
        description="The seller sees your reason and can edit and resubmit."
        confirmLabel="Reject listing"
        reason={{
          label: "Reason for rejection",
          placeholder: "e.g. Photos are blurry, price looks wrong…",
        }}
        onConfirm={(reason) =>
          run(
            () => rejectListing(act!.l._id, reason ?? ""),
            "Listing rejected",
          )()
        }
      />
      <ConfirmDialog
        open={act?.kind === "remove"}
        onOpenChange={(o) => !o && setAct(null)}
        destructive
        title="Remove this listing?"
        description="It is taken down from the marketplace. Orders already placed are not affected."
        confirmLabel="Remove listing"
        reason={{
          label: "Reason for removal",
          placeholder: "Why is this listing being removed?",
        }}
        onConfirm={(reason) =>
          run(
            () => removeListing(act!.l._id, reason ?? ""),
            "Listing removed",
          )()
        }
      />
    </>
  );
}
