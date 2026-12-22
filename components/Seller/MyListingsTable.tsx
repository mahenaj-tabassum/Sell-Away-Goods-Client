"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ConfirmDialog from "@/components/Shared/ConfirmDialog";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import FilterSelect from "@/components/Shared/FilterSelect";
import Thumb from "@/components/Shared/Thumb";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { ApiError } from "@/lib/api";
import { fmtDate } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import { deleteListing, getMyListings } from "@/services/seller-listings";
import type { Listing } from "@/types/listing";

const STATUSES = ["pending", "approved", "rejected", "sold", "active"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function MyListingsTable() {
  const { searchParams: sp, update } = useQueryParams();
  const status = sp.get("status") ?? "all";
  const search = sp.get("search") ?? "";
  const page = Math.max(1, Number(sp.get("page")) || 1);
  const [target, setTarget] = useState<Listing | null>(null);

  const q = useApiQuery(`my-listings:${status}:${search}:${page}`, () =>
    getMyListings({
      status: status === "all" ? undefined : status,
      search: search || undefined,
      page,
      limit: 10,
    }),
  );
  const counts = q.data?.counts as Record<string, number> | undefined;

  const columns: Column<Listing>[] = [
    {
      key: "listing",
      header: "Listing",
      cell: (l) => (
        <div className="flex items-center gap-3">
          <Thumb src={l.images?.[0]} />
          <div className="min-w-0">
            <p className="max-w-56 truncate font-medium">{l.title}</p>
            {(l.removalReason || l.rejectionReason) && (
              <p
                className="max-w-56 truncate text-xs text-destructive"
                title={l.removalReason ?? l.rejectionReason}
              >
                {l.removalReason ? "Removed: " : "Rejected: "}
                {l.removalReason ?? l.rejectionReason}
              </p>
            )}
          </div>
        </div>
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
      cell: (l) =>
        l.removalReason ? (
          <StatusBadge status="removed" />
        ) : (
          <StatusBadge status={l.status ?? "pending"} />
        ),
    },
    { key: "views", header: "Views", cell: (l) => l.views },
    {
      key: "created",
      header: "Created",
      cell: (l) => (
        <span className="text-muted-foreground">{fmtDate(l.createdAt)}</span>
      ),
    },
    {
      key: "actions",
      header: <span className="block text-right">Actions</span>,
      cell: (l) => (
        <div className="flex justify-end gap-2">
          {l.status === "sold" ? (
            <span className="px-2 text-xs text-muted-foreground">Sold</span>
          ) : (
            <Button asChild size="sm" variant="outline" className="gap-1.5">
              <Link href={`/dashboard/seller/listings/${l._id}/edit`}>
                <Pencil /> Edit
              </Link>
            </Button>
          )}
          <Button
            size="sm"
            variant="destructive"
            onClick={() => setTarget(l)}
            className="cursor-pointer gap-1.5"
          >
            <Trash2 /> Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        rows={q.data?.listings}
        rowKey={(l) => l._id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        search={{
          value: search,
          onChange: (v) => update({ search: v }),
          placeholder: "Search my listings…",
        }}
        filters={
          <FilterSelect
            label="Filter by status"
            value={status}
            options={[
              { value: "all", label: "All statuses" },
              ...STATUSES.map((s) => ({
                value: s,
                label:
                  counts?.[s] != null ? `${cap(s)} (${counts[s]})` : cap(s),
              })),
            ]}
            onChange={(v) => update({ status: v === "all" ? null : v })}
          />
        }
        meta={q.data?.meta}
        empty={{
          title:
            search || status !== "all"
              ? "No listings match"
              : "You haven't listed anything yet",
          description:
            search || status !== "all"
              ? "Try a different search or status."
              : "Create your first listing. An admin reviews it before it goes live.",
          action:
            search || status !== "all"
              ? undefined
              : {
                  label: "Create listing",
                  href: "/dashboard/seller/listings/create",
                },
        }}
      />

      <ConfirmDialog
        open={!!target}
        onOpenChange={(o) => !o && setTarget(null)}
        destructive
        title="Delete this listing?"
        description={`“${target?.title ?? ""}” will be removed from the marketplace. Past orders and sales records stay untouched. It can't be deleted while an order is confirmed or shipped.`}
        confirmLabel="Delete listing"
        onConfirm={async () => {
          try {
            await deleteListing(target!._id);
            toast.success("Listing deleted");
            q.refetch();
          } catch (e) {
            toast.error(
              e instanceof ApiError
                ? e.message
                : "Could not delete the listing.",
            );
            throw e;
          }
        }}
      />
    </>
  );
}
