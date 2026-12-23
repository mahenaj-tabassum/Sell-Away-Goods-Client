"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { DistributionDonut } from "@/components/Charts/AdminCharts";
import { toDistribution, type Distribution } from "@/lib/analytics-utils";
import {
  CircleAlert,
  Heart,
  PackageOpen,
  RefreshCw,
  ShoppingBag,
  Star,
  Wallet,
} from "lucide-react";
import MarketArt from "@/components/Shared/MarketArt";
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
import { ApiError, api } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import type {
  UserAnalyticsResponse,
  UserOverviewData,
} from "@/types/dashboard";
import StatCard from "../Shared/StatCard";
import StatusBadge from "../Shared/StatusBadge";
import WelcomeBanner from "./WelcomeBanner";

type Overview = UserOverviewData & {
  orderDist: ReturnType<typeof toDistribution>;
};

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: Overview };

const titleOf = (x: {
  listingSnapshot?: { title?: string };
  listingTitle?: string;
  listing?: { title?: string };
  listingId?: { title?: string } | string;
}) =>
  x.listingSnapshot?.title ??
  x.listingTitle ??
  x.listing?.title ??
  (typeof x.listingId === "object" ? x.listingId?.title : undefined) ??
  "Listing";

function normalize(raw: UserAnalyticsResponse): Overview {
  return {
    totalOrders: raw.stats?.totalOrders ?? 0,
    totalSpent: raw.stats?.totalSpent ?? 0,
    wishlistCount: raw.stats?.wishlistCount ?? 0,

    recentOrders: (raw.recentOrders ?? []).map((o) => ({
      _id: String(o._id),
      listingTitle: titleOf(o),
      amount: o.amount ?? 0,
      status: o.status ?? "pending",
      paymentStatus: o.paymentStatus ?? "unpaid",
      createdAt: o.createdAt ?? new Date().toISOString(),
    })),

    recentReviews: (raw.recentReviews ?? []).map((r) => ({
      _id: String(r._id),
      listingTitle: titleOf(r),
      rating: r.rating ?? 0,
      comment: r.comment ?? "",
      createdAt: r.createdAt ?? new Date().toISOString(),
    })),

    orderDist: toDistribution(
      (raw.stats as { ordersByStatus?: Distribution } | undefined)
        ?.ordersByStatus,
    ),
  };
}

function EmptyState({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="relative isolate flex flex-col items-center overflow-hidden px-4 py-10 text-center">
      <MarketArt
        pieces={[
          { name: "box", className: "-bottom-3 -left-4 w-28 opacity-60" },
          { name: "bag", className: "-bottom-3 -right-2 w-20 opacity-60" },
        ]}
      />

      <span className="relative grid size-12 place-items-center rounded-full bg-accent text-primary">
        <PackageOpen className="size-6" />
      </span>

      <h3 className="relative mt-3 font-heading text-lg font-semibold">
        {title}
      </h3>

      <p className="relative mt-1 max-w-xs text-sm text-muted-foreground">
        {text}
      </p>

      {action && (
        <Button asChild className="relative mt-4 rounded-xl">
          <Link href={action.href}>{action.label}</Link>
        </Button>
      )}
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-28 rounded-xl" />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Skeleton className="h-80 rounded-xl xl:col-span-2" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  );
}

export default function UserOverview({ name }: { name: string }) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    api<UserAnalyticsResponse>("/analytics/user")
      .then((raw) => {
        if (!cancelled) {
          setState({ status: "ready", data: normalize(raw) });
        }
      })
      .catch((e) => {
        if (cancelled) return;

        setState({
          status: "error",
          message:
            e instanceof ApiError
              ? e.message
              : "We couldn't reach the server. Check your connection and try again.",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = () => {
    setState({ status: "loading" });
    setAttempt((a) => a + 1);
  };

  return (
    <div className="space-y-6">
      <WelcomeBanner name={name} />

      {state.status === "loading" && <OverviewSkeleton />}

      {state.status === "error" && (
        <Card role="alert" className="items-center gap-3 py-10 text-center">
          <CircleAlert className="size-8 text-destructive" />

          <p className="max-w-sm text-sm text-muted-foreground">
            {state.message}
          </p>

          <Button
            onClick={retry}
            variant="outline"
            className="cursor-pointer gap-2"
          >
            <RefreshCw /> Try again
          </Button>
        </Card>
      )}

      {state.status === "ready" && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard
              icon={ShoppingBag}
              label="Total orders"
              value={state.data.totalOrders}
            />

            <StatCard
              icon={Wallet}
              label="Total spent"
              value={formatPrice(state.data.totalSpent)}
              hint="Paid orders only"
            />

            <StatCard
              icon={Heart}
              label="Wishlist"
              value={state.data.wishlistCount}
              hint="Saved listings"
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Recent orders</CardTitle>
                  <CardDescription>Your latest purchases</CardDescription>
                </div>

                <Button asChild variant="ghost" size="sm">
                  <Link href="/dashboard/user/orders">View all</Link>
                </Button>
              </CardHeader>

              <CardContent className="px-0">
                {state.data.recentOrders.length === 0 ? (
                  <EmptyState
                    title="No orders yet"
                    text="When you buy something, it will show up here."
                    action={{
                      label: "Browse listings",
                      href: "/browse",
                    }}
                  />
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pl-6">Order</TableHead>
                        <TableHead>Item</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Payment</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="pr-6 text-right">Date</TableHead>
                      </TableRow>
                    </TableHeader>

                    <TableBody>
                      {state.data.recentOrders.map((o) => (
                        <TableRow key={o._id}>
                          <TableCell className="pl-6 font-medium">
                            <Link
                              href={`/dashboard/user/orders/${o._id}`}
                              className="text-primary underline-offset-4 hover:underline"
                            >
                              #{o._id.slice(-6).toUpperCase()}
                            </Link>
                          </TableCell>

                          <TableCell className="max-w-48 truncate">
                            {o.listingTitle}
                          </TableCell>

                          <TableCell>{formatPrice(o.amount)}</TableCell>

                          <TableCell>
                            <StatusBadge status={o.paymentStatus} />
                          </TableCell>

                          <TableCell>
                            <StatusBadge status={o.status} />
                          </TableCell>

                          <TableCell className="pr-6 text-right text-muted-foreground">
                            {format(new Date(o.createdAt), "dd MMM yyyy")}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Recent reviews</CardTitle>
                  <CardDescription>What you told sellers</CardDescription>
                </div>

                <Button asChild variant="ghost" size="sm">
                  <Link href="/dashboard/user/reviews">View all</Link>
                </Button>
              </CardHeader>

              <CardContent>
                {state.data.recentReviews.length === 0 ? (
                  <EmptyState
                    title="No reviews yet"
                    text="Once an order is delivered you can review the seller."
                  />
                ) : (
                  <ul className="divide-y">
                    {state.data.recentReviews.map((r) => (
                      <li
                        key={r._id}
                        className="space-y-1 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-semibold">
                            {r.listingTitle}
                          </p>

                          <span
                            className="flex shrink-0 gap-0.5"
                            aria-label={`${r.rating} out of 5 stars`}
                          >
                            {Array.from({ length: 5 }, (_, i) => (
                              <Star
                                key={i}
                                className={
                                  i < r.rating
                                    ? "size-3.5 fill-chart-2 text-chart-2"
                                    : "size-3.5 text-border"
                                }
                              />
                            ))}
                          </span>
                        </div>

                        {r.comment && (
                          <p className="line-clamp-2 text-sm text-muted-foreground">
                            {r.comment}
                          </p>
                        )}

                        <p className="text-xs text-muted-foreground">
                          {format(new Date(r.createdAt), "dd MMM yyyy")}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Orders by status</CardTitle>
              <CardDescription>Where your purchases stand</CardDescription>
            </CardHeader>

            <CardContent>
              {state.data.orderDist.length ? (
                <DistributionDonut data={state.data.orderDist} />
              ) : (
                <EmptyState
                  title="No orders yet"
                  text="Your order chart will appear here."
                />
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
