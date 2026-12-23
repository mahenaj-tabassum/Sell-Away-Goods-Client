"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Boxes,
  ClipboardCheck,
  ShoppingBag,
  Store,
  Users,
  Wallet,
} from "lucide-react";
import {
  ActivityChart,
  ApplicationTrendChart,
  CategoryBars,
  DistributionDonut,
} from "@/components/Charts/AdminCharts";
import StatCard from "@/components/Dashboard/Shared/StatCard";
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
import { formatPrice } from "@/lib/utils";
import { getAdminAnalytics } from "@/services/admin";

const MONTHS = [3, 6, 12, 24].map((m) => ({
  value: String(m),
  label: `Last ${m} months`,
}));
const hintOf = (d: ReturnType<typeof toDistribution>) =>
  d.map((x) => `${x.count} ${x.status}`).join(" · ") || undefined;

function ChartCard({
  title,
  description,
  className,
  children,
}: {
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function AdminOverview({ name }: { name: string }) {
  const [months, setMonths] = useState("12");
  const q = useApiQuery(`admin-analytics:${months}`, () =>
    getAdminAnalytics(Number(months)),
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

  const {
    stats: s,
    monthlyTrends = [],
    popularCategories = [],
    topSellers = [],
    sellerApplications: apps,
  } = q.data;
  const listingDist = toDistribution(q.data.listingStatusDistribution);
  const orderDist = toDistribution(q.data.ordersByStatus);
  const sellerDist = toDistribution(s.sellersByStatus);
  const cats = popularCategories
    .map((c) => ({
      name: c.name ?? c._id ?? "Unknown",
      count: c.listings ?? c.count ?? c.listingsCount ?? 0,
    }))
    .filter((c) => c.count > 0);
  const trends = apps?.trends ?? [];
  const pending = s.pendingSellerApplications ?? apps?.counts?.pending ?? 0;
  const hasActivity = monthlyTrends.some(
    (m) => m.listings || m.orders || m.revenue,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold sm:text-3xl">
            Welcome back, {name}!
          </h1>
          <p className="text-muted-foreground">
            Platform overview and what needs your attention.
          </p>
        </div>
        <FilterSelect
          label="Time range"
          value={months}
          options={MONTHS}
          onChange={setMonths}
        />
      </div>

      {pending > 0 && (
        <p className="flex flex-wrap items-center gap-3 rounded-xl bg-chart-2/15 px-4 py-3 text-sm">
          <strong>{pending}</strong> seller application
          {pending > 1 ? "s are" : " is"} waiting for review.
          <Link
            href="/dashboard/admin/sellers"
            className="font-semibold text-primary hover:underline"
          >
            Review now
          </Link>
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          icon={Users}
          label="Total users"
          value={(s.totalUsers ?? 0).toLocaleString("en-US")}
          hint={
            s.bannedUsers
              ? `${s.bannedUsers} banned`
              : hintOf(toDistribution(s.usersByRole))
          }
        />
        <StatCard
          icon={Store}
          label="Total sellers"
          value={s.totalSellers ?? 0}
          hint={hintOf(sellerDist)}
        />
        <StatCard
          icon={Boxes}
          label="Total listings"
          value={s.totalListings ?? 0}
          hint={hintOf(listingDist)}
        />
        <StatCard
          icon={ShoppingBag}
          label="Total orders"
          value={s.totalOrders ?? 0}
          hint={`${s.paidOrders ?? 0} paid`}
        />
        <StatCard
          icon={Wallet}
          label="Total revenue"
          value={formatPrice(s.totalRevenue ?? 0)}
          hint={
            s.refundedAmount
              ? `${formatPrice(s.refundedAmount)} refunded`
              : "Paid orders"
          }
        />
        <StatCard
          icon={ClipboardCheck}
          label="Pending applications"
          value={pending}
          hint={
            apps?.approvalRate != null
              ? `${Math.round(apps.approvalRate)}% approval rate`
              : undefined
          }
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <ChartCard
          title="Monthly activity"
          description="Bars: new listings and orders. Line: revenue"
          className="xl:col-span-2"
        >
          {hasActivity ? (
            <ActivityChart data={monthlyTrends} />
          ) : (
            <EmptyState compact art="none" title="No activity in this period" />
          )}
        </ChartCard>
        <ChartCard
          title="Listing status"
          description="All listings on the platform"
        >
          {listingDist.length ? (
            <DistributionDonut data={listingDist} />
          ) : (
            <EmptyState compact art="none" title="No listings yet" />
          )}
        </ChartCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <ChartCard title="Order status">
          {orderDist.length ? (
            <DistributionDonut data={orderDist} />
          ) : (
            <EmptyState compact art="none" title="No orders yet" />
          )}
        </ChartCard>
        <ChartCard
          title="Popular categories"
          description="By number of listings"
        >
          {cats.length ? (
            <CategoryBars data={cats} />
          ) : (
            <EmptyState compact art="none" title="No category data yet" />
          )}
        </ChartCard>
        <ChartCard
          title="Seller applications"
          description="Submitted, approved and rejected per month"
        >
          {trends.some((t) => t.submitted || t.approved || t.rejected) ? (
            <ApplicationTrendChart data={trends} />
          ) : (
            <EmptyState
              compact
              art="none"
              title="No applications in this period"
            />
          )}
        </ChartCard>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg">Top sellers</CardTitle>
            <CardDescription>Ranked by revenue</CardDescription>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/admin/sellers?tab=sellers">All sellers</Link>
          </Button>
        </CardHeader>
        <CardContent className="px-0">
          {topSellers.length === 0 ? (
            <EmptyState compact art="none" title="No sales yet" />
          ) : (
            <Table style={{ minWidth: 480 }}>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">#</TableHead>
                  <TableHead>Seller</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead className="pr-6 text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topSellers.slice(0, 5).map((t, i) => (
                  <TableRow key={t._id ?? i}>
                    <TableCell className="pl-6 text-muted-foreground">
                      {i + 1}
                    </TableCell>
                    <TableCell className="font-medium">
                      {t.businessName || t.name || "Seller"}
                    </TableCell>
                    <TableCell>{t.orders ?? t.totalOrders ?? 0}</TableCell>
                    <TableCell className="pr-6 text-right font-medium">
                      {formatPrice(t.revenue ?? t.totalRevenue ?? 0)}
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
