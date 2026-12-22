"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Boxes,
  Eye,
  PackageCheck,
  ShoppingBag,
  Star,
  Wallet,
} from "lucide-react";
import StatCard from "@/components/Dashboard/Shared/StatCard";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import StatusDonut from "@/components/Charts/StatusDonut";
import TrendChart from "@/components/Charts/TrendChart";
import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import FilterSelect from "@/components/Shared/FilterSelect";
import { ChartSkeleton } from "@/components/Shared/Skeletons";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useApiQuery } from "@/hooks/useApiQuery";
import { toDistribution } from "@/lib/analytics-utils";
import { fmtDate, shortId, toOrderRow } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import { getSellerAnalytics } from "@/services/seller-listings";

const MONTHS = [3, 6, 12, 24].map((m) => ({
  value: String(m),
  label: `Last ${m} months`,
}));

export default function SellerOverview({ name }: { name: string }) {
  const [months, setMonths] = useState("12");
  const q = useApiQuery(`seller-analytics:${months}`, () =>
    getSellerAnalytics(Number(months)),
  );

  if (q.loading && !q.data) {
    return (
      <div className="space-y-6" aria-busy="true">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ChartSkeleton />
          </div>
          <ChartSkeleton />
        </div>
      </div>
    );
  }
  if (!q.data) return <ErrorState message={q.error} onRetry={q.refetch} />;

  const { stats: s, monthlyTrends = [], recentOrders = [] } = q.data;
  const dist = toDistribution(q.data.listingStatusDistribution);
  const recent = recentOrders.map(toOrderRow).slice(0, 5);
  const hasTrend = monthlyTrends.some((m) => m.orders > 0 || m.revenue > 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold sm:text-3xl">
            Welcome back, {name}!
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s how your shop is doing.
          </p>
        </div>
        <FilterSelect
          label="Time range"
          value={months}
          options={MONTHS}
          onChange={setMonths}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          icon={Boxes}
          label="Total listings"
          value={s.totalListings ?? 0}
          hint={`${s.activeListings ?? 0} active · ${s.pendingListings ?? 0} pending · ${s.soldListings ?? 0} sold`}
        />
        <StatCard
          icon={ShoppingBag}
          label="Orders received"
          value={s.totalOrders ?? 0}
        />
        <StatCard
          icon={Wallet}
          label="Total revenue"
          value={formatPrice(s.totalRevenue ?? 0)}
          hint="Paid orders"
        />
        <StatCard
          icon={PackageCheck}
          label="Pending shipments"
          value={s.pendingShipments ?? 0}
          hint="Paid, waiting for you"
        />
        <StatCard
          icon={Eye}
          label="Total views"
          value={(s.totalViews ?? 0).toLocaleString("en-US")}
        />
        <StatCard
          icon={Star}
          label="Average rating"
          value={s.totalReviews ? (s.averageRating ?? 0).toFixed(1) : "—"}
          hint={`${s.totalReviews ?? 0} reviews`}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">
              Monthly orders and revenue
            </CardTitle>
            <CardDescription>
              Bars show revenue, the line shows orders
            </CardDescription>
          </CardHeader>
          <CardContent>
            {hasTrend ? (
              <TrendChart data={monthlyTrends} />
            ) : (
              <EmptyState
                compact
                art="none"
                title="No sales in this period"
                description="Your monthly trend will appear after your first paid order."
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Listing status</CardTitle>
            <CardDescription>Where your listings stand</CardDescription>
          </CardHeader>
          <CardContent>
            {dist.length ? (
              <StatusDonut data={dist} />
            ) : (
              <EmptyState
                compact
                title="No listings yet"
                action={{
                  label: "Create listing",
                  href: "/dashboard/seller/listings/create",
                }}
              />
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg">Recent orders</CardTitle>
            <CardDescription>Latest orders for your listings</CardDescription>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/seller/sales">View all</Link>
          </Button>
        </CardHeader>
        <CardContent className="px-0">
          {recent.length === 0 ? (
            <EmptyState
              compact
              title="No orders yet"
              description="Orders will show up here as buyers pay."
            />
          ) : (
            <Table style={{ minWidth: 560 }}>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Order</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="pl-6 font-medium text-primary">
                      {shortId(o.id)}
                    </TableCell>
                    <TableCell className="max-w-48 truncate">
                      {o.title}
                    </TableCell>
                    <TableCell>{formatPrice(o.amount)}</TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                    <TableCell className="pr-6 text-right text-muted-foreground">
                      {fmtDate(o.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
