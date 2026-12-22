"use client";

import { useState } from "react";
import { Eye } from "lucide-react";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import DateRangeFilter from "@/components/Shared/DateRangeFilter";
import FilterSelect from "@/components/Shared/FilterSelect";
import Thumb from "@/components/Shared/Thumb";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { fv, personOf, withCounts } from "@/lib/admin-utils";
import { fmtDate, shortId, toOrderRow, type OrderRow, type RawOrder, type Ref } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import { getAdminOrders } from "@/services/admin";
import OrderDrawer from "./OrderDrawer";
import PersonCell from "./PersonCell";
import RefundDialog, { type RefundTarget } from "./RefundDialog";

type Row = OrderRow & { buyerEmail?: string; sellerName?: string };

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"];
const PAYMENTS = [{ value: "all", label: "All payments" }, ...["unpaid", "paid", "failed", "refunded"].map((v) => ({ value: v, label: v.charAt(0).toUpperCase() + v.slice(1) }))];
const REFUNDS = [
  { value: "all", label: "Refund: any" },
  { value: "requested", label: "Requested" },
  { value: "processing", label: "Processing" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export default function AdminOrders() {
  const { searchParams: sp, update } = useQueryParams();
  const status = sp.get("status") ?? "all";
  const payment = sp.get("paymentStatus") ?? "all";
  const refund = sp.get("refund") ?? "all";
  const from = sp.get("dateFrom") ?? "";
  const to = sp.get("dateTo") ?? "";
  const search = sp.get("search") ?? "";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const q = useApiQuery(`admin-orders:${[status, payment, refund, from, to, search, page].join(":")}`, () =>
    getAdminOrders({ status: fv(status), paymentStatus: fv(payment), refund: fv(refund), dateFrom: from || undefined, dateTo: to || undefined, search: search || undefined, sort: "newest", page, limit: 10 }),
  );

  const [viewId, setViewId] = useState<string | null>(null);
  const [refundTarget, setRefundTarget] = useState<RefundTarget>(null);

  const rows: Row[] | undefined = q.data?.orders.map((o) => {
    const raw = o as RawOrder & { seller?: Ref; sellerId?: Ref };
    return {
      ...toOrderRow(o),
      buyerEmail: personOf(o.buyer, o.buyerId)?.email,
      sellerName: personOf(raw.seller, raw.sellerId)?.businessName || personOf(raw.seller, raw.sellerId)?.name,
    };
  });
  const pendingRefunds = q.data?.pendingRefundRequests ?? 0;

  const columns: Column<Row>[] = [
    { key: "order", header: "Order", cell: (o) => <button type="button" onClick={() => setViewId(o.id)} className="cursor-pointer font-medium text-primary hover:underline">{shortId(o.id)}</button> },
    { key: "item", header: "Item", cell: (o) => <div className="flex items-center gap-3"><Thumb src={o.image} /><span className="max-w-40 truncate">{o.title}</span></div> },
    { key: "buyer", header: "Buyer", cell: (o) => <PersonCell name={o.buyerName} sub={o.buyerEmail} /> },
    { key: "seller", header: "Seller", cell: (o) => <span className="block max-w-32 truncate">{o.sellerName ?? "—"}</span> },
    { key: "amount", header: "Amount", cell: (o) => <span className="font-medium">{formatPrice(o.amount)}</span> },
    { key: "payment", header: "Payment", cell: (o) => <StatusBadge status={o.paymentStatus} /> },
    { key: "status", header: "Status", cell: (o) => <div className="space-y-1"><StatusBadge status={o.status} />{o.refundStatus && <p className="text-[11px] text-muted-foreground">Refund: {o.refundStatus}</p>}</div> },
    { key: "date", header: "Date", cell: (o) => <span className="text-muted-foreground">{fmtDate(o.createdAt)}</span> },
    {
      key: "action",
      header: <span className="block text-right">Action</span>,
      cell: (o) => (
        <div className="flex justify-end">
          <Button size="sm" variant={o.refundStatus === "requested" ? "default" : "outline"} onClick={() => setViewId(o.id)} className="cursor-pointer gap-1.5">
            <Eye /> {o.refundStatus === "requested" ? "Review refund" : "View"}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      {pendingRefunds > 0 && refund !== "requested" && (
        <p className="mb-4 flex flex-wrap items-center gap-3 rounded-xl bg-chart-2/15 px-4 py-3 text-sm">
          <strong>{pendingRefunds}</strong> refund request{pendingRefunds > 1 ? "s are" : " is"} waiting for you.
          <button type="button" onClick={() => update({ refund: "requested" })} className="cursor-pointer font-semibold text-primary hover:underline">Show them</button>
        </p>
      )}

      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(o) => o.id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={1100}
        search={{ value: search, onChange: (v) => update({ search: v }), placeholder: "Order ID, name or email…" }}
        filters={
          <>
            <FilterSelect label="Filter by order status" value={status} options={withCounts(STATUSES, q.data?.counts)} onChange={(v) => update({ status: v === "all" ? null : v })} />
            <FilterSelect label="Filter by payment" value={payment} options={PAYMENTS} onChange={(v) => update({ paymentStatus: v === "all" ? null : v })} />
            <FilterSelect label="Filter by refund" value={refund} options={REFUNDS} onChange={(v) => update({ refund: v === "all" ? null : v })} />
            <DateRangeFilter from={from} to={to} onChange={(k, v) => update({ [k]: v })} />
          </>
        }
        meta={q.data?.meta}
        empty={{ title: "No orders found", description: "Try changing the filters or the date range." }}
      />

      {viewId && (
        <OrderDrawer
          key={viewId}
          id={viewId}
          onClose={() => setViewId(null)}
          onRefund={(mode, orderId, label) => { setViewId(null); setRefundTarget({ mode, orderId, label }); }}
        />
      )}
      <RefundDialog target={refundTarget} onClose={() => setRefundTarget(null)} onDone={q.refetch} />
    </>
  );
}