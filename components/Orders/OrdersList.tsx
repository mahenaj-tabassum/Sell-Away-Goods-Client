"use client";

import Link from "next/link";
import { Eye } from "lucide-react";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import FilterSelect from "@/components/Shared/FilterSelect";
import PaginationBar from "@/components/Shared/PaginationBar";
import { TableSkeleton } from "@/components/Shared/Skeletons";
import Thumb from "@/components/Shared/Thumb";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useQueryParams } from "@/hooks/useQueryParams";
import { fmtDate, shortId, toOrderRow } from "@/lib/order-utils";
import { cn, formatPrice } from "@/lib/utils";
import { getMyOrders } from "@/services/orders";
import ReceiptButton from "./ReceiptButton";

const STATUSES = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
];
const PAYMENTS = ["unpaid", "paid", "failed", "refunded"];
const LIMIT = 10;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function OrdersList({ basePath }: { basePath: string }) {
  const { searchParams: sp, update } = useQueryParams();
  const status = sp.get("status") ?? "all";
  const payment = sp.get("paymentStatus") ?? "all";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const q = useApiQuery(`my-orders:${status}:${payment}:${page}`, () =>
    getMyOrders({
      status: status === "all" ? undefined : status,
      paymentStatus: payment === "all" ? undefined : payment,
      page,
      limit: LIMIT,
    }),
  );

  const rows = q.data?.orders.map(toOrderRow);
  const counts = q.data?.counts;
  const hasFilters = status !== "all" || payment !== "all";

  const statusOptions = [
    { value: "all", label: "All statuses" },
    ...STATUSES.map((s) => ({
      value: s,
      label: counts?.[s] != null ? `${cap(s)} (${counts[s]})` : cap(s),
    })),
  ];
  const paymentOptions = [
    { value: "all", label: "All payments" },
    ...PAYMENTS.map((s) => ({ value: s, label: cap(s) })),
  ];

  return (
    <Card className="gap-0 py-0">
      <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-end">
        <FilterSelect
          label="Filter by order status"
          value={status}
          options={statusOptions}
          onChange={(v) => update({ status: v === "all" ? null : v })}
        />
        <FilterSelect
          label="Filter by payment status"
          value={payment}
          options={paymentOptions}
          onChange={(v) => update({ paymentStatus: v === "all" ? null : v })}
        />
      </div>

      {q.loading && !q.data ? (
        <TableSkeleton cols={6} />
      ) : q.error && !q.data ? (
        <div className="p-4">
          <ErrorState
            message={q.error}
            onRetry={q.refetch}
            className="border-0 shadow-none ring-0"
          />
        </div>
      ) : !rows || rows.length === 0 ? (
        <div className="p-4">
          <EmptyState
            compact
            art={hasFilters ? "search" : "box"}
            title={
              hasFilters ? "No orders match these filters" : "No orders yet"
            }
            description={
              hasFilters
                ? "Try a different status or payment filter."
                : "When you buy something, it will show up here."
            }
            action={
              hasFilters
                ? undefined
                : { label: "Browse listings", href: "/browse" }
            }
          />
        </div>
      ) : (
        <div
          className={cn("transition-opacity", q.loading && "opacity-60")}
          aria-busy={q.loading}
        >
          {/* desktop */}
          <div className="hidden md:block">
            <Table style={{ minWidth: 820 }}>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Order</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="py-3 pl-6 font-medium">
                      <Link
                        href={`${basePath}/${o.id}`}
                        className="text-primary underline-offset-4 hover:underline"
                      >
                        {shortId(o.id)}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Thumb src={o.image} />
                        <span className="max-w-48 truncate">{o.title}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      {formatPrice(o.amount)}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <StatusBadge status={o.paymentStatus} />
                        {o.transactionId && (
                          <p className="max-w-32 truncate font-mono text-[11px] text-muted-foreground">
                            {o.transactionId}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {fmtDate(o.createdAt)}
                    </TableCell>
                    <TableCell className="pr-6">
                      <div className="flex justify-end gap-2">
                        {o.paymentStatus === "paid" && (
                          <ReceiptButton orderId={o.id} />
                        )}
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="gap-1.5"
                        >
                          <Link href={`${basePath}/${o.id}`}>
                            <Eye /> View
                          </Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* mobile cards */}
          <ul className="divide-y md:hidden">
            {rows.map((o) => (
              <li key={o.id} className="space-y-3 p-4">
                <div className="flex gap-3">
                  <Thumb src={o.image} className="size-14" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{o.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {shortId(o.id)} · {fmtDate(o.createdAt)}
                    </p>
                    <p className="mt-1 font-heading font-bold text-primary">
                      {formatPrice(o.amount)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={o.status} />
                  <StatusBadge status={o.paymentStatus} />
                </div>
                <div className="flex gap-2">
                  <Button asChild size="sm" className="flex-1">
                    <Link href={`${basePath}/${o.id}`}>View details</Link>
                  </Button>
                  {o.paymentStatus === "paid" && (
                    <ReceiptButton orderId={o.id} />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {q.data?.meta && q.data.meta.totalPages > 1 && (
        <div className="border-t px-4 py-4 sm:px-6">
          <PaginationBar meta={q.data.meta} />
        </div>
      )}
    </Card>
  );
}
