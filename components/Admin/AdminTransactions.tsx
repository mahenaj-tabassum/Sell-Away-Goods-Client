"use client";

import Link from "next/link";
import { CircleDollarSign, Receipt, Undo2 } from "lucide-react";
import StatCard from "@/components/Dashboard/Shared/StatCard";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import DataTable, { type Column } from "@/components/Shared/DataTable";
import DateRangeFilter from "@/components/Shared/DateRangeFilter";
import FilterSelect from "@/components/Shared/FilterSelect";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { cap, fv } from "@/lib/admin-utils";
import { fmtDate, refId } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import { getAdminPayments } from "@/services/admin";
import type { Person, RawPayment } from "@/types/admin";
import PersonCell from "./PersonCell";

const STATUS = [
  { value: "all", label: "All statuses" },
  ...["pending", "paid", "failed", "refunded"].map((v) => ({
    value: v,
    label: cap(v),
  })),
];

const METHOD = [
  { value: "all", label: "All methods" },
  { value: "stripe", label: "Stripe" },
  { value: "card", label: "Card" },
];

const orderOf = (p: RawPayment) =>
  typeof p.orderId === "object" ? p.orderId : undefined;

const personOf = (v?: Person | string) =>
  typeof v === "object" ? v : undefined;

const buyerOf = (p: RawPayment) => personOf(orderOf(p)?.buyerId) ?? p.buyer;

const sellerOf = (p: RawPayment) => personOf(orderOf(p)?.sellerId) ?? p.seller;

export default function AdminTransactions() {
  const { searchParams: sp, update } = useQueryParams();

  const status = sp.get("status") ?? "all";
  const method = sp.get("method") ?? "all";
  const from = sp.get("dateFrom") ?? "";
  const to = sp.get("dateTo") ?? "";
  const search = sp.get("search") ?? "";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const q = useApiQuery(
    `admin-payments:${[status, method, from, to, search, page].join(":")}`,
    () =>
      getAdminPayments({
        status: fv(status),
        method: fv(method),
        dateFrom: from || undefined,
        dateTo: to || undefined,
        search: search || undefined,
        sort: "newest",
        page,
        limit: 10,
      }),
  );

  const sum = q.data?.summary;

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
        const id = refId(p.orderId as never);

        return id ? (
          <Link
            href={`/dashboard/admin/orders?search=${id}`}
            className="font-medium text-primary hover:underline"
          >
            #{id.slice(-6).toUpperCase()}
          </Link>
        ) : (
          "—"
        );
      },
    },
    {
      key: "buyer",
      header: "Buyer",
      cell: (p) => {
        const b = buyerOf(p);

        return (
          <PersonCell name={b?.name} sub={b?.email} image={b?.profileImage} />
        );
      },
    },
    {
      key: "seller",
      header: "Seller",
      cell: (p) => {
        const s = sellerOf(p);

        return (
          <span className="block max-w-32 truncate">
            {s?.businessName || s?.name || "—"}
          </span>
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
          label="Platform revenue"
          value={formatPrice(sum?.revenue ?? 0)}
          hint="Paid payments"
        />

        <StatCard
          icon={Undo2}
          label="Refunded"
          value={formatPrice(sum?.refundedAmount ?? 0)}
        />

        <StatCard
          icon={Receipt}
          label="Paid transactions"
          value={sum?.byStatus?.paid?.count ?? 0}
          hint={`${sum?.byStatus?.failed?.count ?? 0} failed`}
        />
      </div>

      <DataTable
        columns={columns}
        rows={q.data?.payments}
        rowKey={(p) => p._id}
        isLoading={q.loading && !q.data}
        error={!q.data ? q.error : null}
        onRetry={q.refetch}
        minWidth={1000}
        search={{
          value: search,
          onChange: (v) => update({ search: v }),
          placeholder: "Transaction, order, name or email…",
        }}
        filters={
          <>
            <FilterSelect
              label="Filter by status"
              value={status}
              options={STATUS}
              onChange={(v) => update({ status: v === "all" ? null : v })}
            />

            <FilterSelect
              label="Filter by method"
              value={method}
              options={METHOD}
              onChange={(v) => update({ method: v === "all" ? null : v })}
            />

            <DateRangeFilter
              from={from}
              to={to}
              onChange={(k, v) => update({ [k]: v })}
            />
          </>
        }
        meta={q.data?.meta}
        empty={{
          title: "No transactions found",
          description: "Payments will appear here as buyers check out.",
        }}
      />
    </div>
  );
}
