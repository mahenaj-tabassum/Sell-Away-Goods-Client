"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Truck } from "lucide-react";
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
import {
  fmtDate,
  refundOpen,
  shortId,
  toOrderRow,
  type OrderRow,
} from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import { getSales, markShipped } from "@/services/orders";
import ShippingDialog from "./ShippingDialog";

const STATUSES = ["confirmed", "shipped", "delivered", "cancelled", "refunded"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function SalesTable() {
  const { searchParams: sp, update } = useQueryParams();
  const status = sp.get("status") ?? "all";
  const payment = sp.get("paymentStatus") ?? "all";
  const page = Math.max(1, Number(sp.get("page")) || 1);
  const [shipTarget, setShipTarget] = useState<OrderRow | null>(null);
  const [addrTarget, setAddrTarget] = useState<OrderRow | null>(null);

  const q = useApiQuery(`sales:${status}:${payment}:${page}`, () =>
    getSales({
      status: status === "all" ? undefined : status,
      paymentStatus: payment === "all" ? undefined : payment,
      page,
      limit: 10,
    }),
  );
  const rows = q.data?.orders.map(toOrderRow);
  const counts = q.data?.counts;

  const columns: Column<OrderRow>[] = [
    {
      key: "order",
      header: "Order",
      cell: (o) => (
        <Link
          href={`/dashboard/seller/sales/${o.id}`}
          className="font-medium text-primary hover:underline"
        >
          {shortId(o.id)}
        </Link>
      ),
    },
    {
      key: "item",
      header: "Item",
      cell: (o) => (
        <div className="flex items-center gap-3">
          <Thumb src={o.image} />
          <span className="max-w-44 truncate">{o.title}</span>
        </div>
      ),
    },
    {
      key: "buyer",
      header: "Buyer",
      cell: (o) => (
        <button
          type="button"
          onClick={() => setAddrTarget(o)}
          className="flex cursor-pointer items-center gap-1.5 text-left hover:text-primary"
          aria-label={`Shipping details for ${o.buyerName}`}
        >
          <MapPin className="size-3.5 shrink-0" />
          <span>
            <span className="block max-w-36 truncate font-medium">
              {o.buyerName}
            </span>
            <span className="block text-xs text-muted-foreground">
              {o.shipping?.city}
            </span>
          </span>
        </button>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      cell: (o) => <span className="font-medium">{formatPrice(o.amount)}</span>,
    },
    {
      key: "payment",
      header: "Payment",
      cell: (o) => <StatusBadge status={o.paymentStatus} />,
    },
    {
      key: "status",
      header: "Status",
      cell: (o) => <StatusBadge status={o.status} />,
    },
    {
      key: "date",
      header: "Date",
      cell: (o) => (
        <span className="text-muted-foreground">{fmtDate(o.createdAt)}</span>
      ),
    },
    {
      key: "action",
      header: <span className="block text-right">Action</span>,
      cell: (o) => (
        <div className="flex justify-end">
          {o.status === "confirmed" ? (
            refundOpen(o.refundStatus) ? (
              <span className="text-xs text-muted-foreground">
                Refund requested
              </span>
            ) : (
              <Button
                size="sm"
                onClick={() => setShipTarget(o)}
                className="cursor-pointer gap-1.5"
              >
                <Truck /> Mark as shipped
              </Button>
            )
          ) : o.status === "shipped" ? (
            // only the buyer can mark an order delivered (protects buyers)
            <span className="text-xs text-muted-foreground">
              Waiting for buyer to confirm delivery
            </span>
          ) : o.status === "delivered" ? (
            <span className="text-xs font-medium text-primary">Completed</span>
          ) : (
            <span className="text-xs text-muted-foreground">—</span>
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      {q.data?.pendingShipments ? (
        <p className="mb-4 rounded-xl bg-chart-2/15 px-4 py-3 text-sm">
          <strong>{q.data.pendingShipments}</strong> paid order
          {q.data.pendingShipments > 1 ? "s are" : " is"} waiting to be shipped.
        </p>
      ) : null}

      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(o) => o.id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={960}
        filters={
          <>
            <FilterSelect
              label="Filter by order status"
              value={status}
              onChange={(v) => update({ status: v === "all" ? null : v })}
              options={[
                { value: "all", label: "All statuses" },
                ...STATUSES.map((s) => ({
                  value: s,
                  label:
                    counts?.[s] != null ? `${cap(s)} (${counts[s]})` : cap(s),
                })),
              ]}
            />
            <FilterSelect
              label="Filter by payment"
              value={payment}
              onChange={(v) =>
                update({ paymentStatus: v === "all" ? null : v })
              }
              options={[
                { value: "all", label: "Paid & refunded" },
                { value: "paid", label: "Paid" },
                { value: "refunded", label: "Refunded" },
              ]}
            />
          </>
        }
        meta={q.data?.meta}
        empty={{
          title: "No sales yet",
          description: "Paid orders for your listings will appear here.",
        }}
      />

      <ConfirmDialog
        open={!!shipTarget}
        onOpenChange={(o) => !o && setShipTarget(null)}
        title="Mark this order as shipped?"
        description={`The buyer will be notified that “${shipTarget?.title ?? "the item"}” is on its way. The buyer confirms delivery.`}
        confirmLabel="Mark as shipped"
        onConfirm={async () => {
          try {
            await markShipped(shipTarget!.id);
            toast.success("Order marked as shipped");
            q.refetch();
          } catch (e) {
            toast.error(
              e instanceof ApiError ? e.message : "Could not update the order.",
            );
            if (e instanceof ApiError && e.status === 409) q.refetch();
            throw e;
          }
        }}
      />
      <ShippingDialog row={addrTarget} onClose={() => setAddrTarget(null)} />
    </>
  );
}
