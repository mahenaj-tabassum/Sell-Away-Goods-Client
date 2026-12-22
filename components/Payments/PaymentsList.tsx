"use client";

import Link from "next/link";
import { CircleDollarSign, Receipt, Undo2 } from "lucide-react";
import StatCard from "@/components/Dashboard/Shared/StatCard";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import FilterSelect from "@/components/Shared/FilterSelect";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { cap, fv } from "@/lib/admin-utils";
import { fmtDate, refId, shortId } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import {
  getMyPayments,
  getSalesPayments,
  type SummaryPart,
} from "@/services/payments";
import type { RawPayment } from "@/types/admin";

type Props = {
  /** buyer = money you paid · seller = money you received */
  mode: "buyer" | "seller";
  /** Where an order opens. Leave empty to show the order id as plain text. */
  orderBasePath?: string;
};

const STATUSES = {
  buyer: ["pending", "paid", "failed", "refunded"],
  seller: ["paid", "refunded"],
} as const;

const totalOf = (v?: SummaryPart) =>
  typeof v === "number" ? v : (v?.total ?? 0);
const countOf = (v?: SummaryPart) =>
  typeof v === "number" ? undefined : v?.count;

export default function PaymentsList({ mode, orderBasePath }: Props) {
  const { searchParams: sp, update } = useQueryParams();
  const status = sp.get("status") ?? "all";
  const page = Math.max(1, Number(sp.get("page")) || 1);
  const buyer = mode === "buyer";

  const q = useApiQuery(`payments:${mode}:${status}:${page}`, () =>
    (buyer ? getMyPayments : getSalesPayments)({
      status: fv(status),
      page,
      limit: 10,
    }),
  );

  const sum = q.data?.summary;
  const paidCount = countOf(sum?.paid);
  const refundedCount = countOf(sum?.refunded);

  const columns: Column<RawPayment>[] = [
    {
      key: "txn",
      header: "Transaction",
      cell: (p) => (
        <span className="block max-w-40 truncate font-mono text-xs">
          {p.transactionId}
        </span>
      ),
    },
    {
      key: "order",
      header: "Order",
      cell: (p) => {
        const id = refId(p.orderId);
        if (!id) return "—";
        return orderBasePath ? (
          <Link
            href={`${orderBasePath}/${id}`}
            className="font-medium text-primary hover:underline"
          >
            {shortId(id)}
          </Link>
        ) : (
          <span className="font-medium">{shortId(id)}</span>
        );
      },
    },
    {
      key: "amount",
      header: "Amount",
      cell: (p) => <span className="font-medium">{formatPrice(p.amount)}</span>,
    },
    {
      key: "method",
      header: "Method",
      cell: (p) => <span className="capitalize">{p.method ?? "—"}</span>,
    },
    {
      key: "status",
      header: "Status",
      cell: (p) => <StatusBadge status={p.status} />,
    },
    {
      key: "date",
      header: "Date",
      cell: (p) => (
        <span className="text-muted-foreground">{fmtDate(p.createdAt)}</span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={CircleDollarSign}
          label={buyer ? "Total paid" : "Total earned"}
          value={formatPrice(totalOf(sum?.paid))}
          hint={paidCount != null ? `${paidCount} payments` : undefined}
        />
        <StatCard
          icon={Undo2}
          label="Refunded"
          value={formatPrice(totalOf(sum?.refunded))}
          hint={refundedCount != null ? `${refundedCount} refunds` : undefined}
        />
        <StatCard
          icon={Receipt}
          label="Transactions"
          value={q.data?.meta?.total ?? 0}
          hint={status === "all" ? "All statuses" : cap(status)}
        />
      </div>

      <DataTable
        columns={columns}
        rows={q.data?.payments}
        rowKey={(p) => p._id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={760}
        filters={
          <FilterSelect
            label="Filter by status"
            value={status}
            options={[
              { value: "all", label: "All statuses" },
              ...STATUSES[mode].map((s) => ({ value: s, label: cap(s) })),
            ]}
            onChange={(v) => update({ status: v === "all" ? null : v })}
          />
        }
        meta={q.data?.meta}
        empty={{
          title: "No payments yet",
          description: buyer
            ? "Your payments will appear here after you buy something."
            : "Payments for your sold items will appear here.",
        }}
      />
    </div>
  );
}
