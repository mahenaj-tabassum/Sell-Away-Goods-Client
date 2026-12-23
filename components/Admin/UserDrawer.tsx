"use client";

import Link from "next/link";
import { Ban, ShieldCheck, Store } from "lucide-react";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ErrorState from "@/components/Shared/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiQuery } from "@/hooks/useApiQuery";
import { fmtDate, shortId, toOrderRow } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import { getAdminSellerAnalytics, getAdminUser } from "@/services/admin";
import type { AdminUser } from "@/types/admin";
import DetailList from "./DetailList";
import EntityDrawer from "./EntityDrawer";
import PersonCell from "./PersonCell";
import type { UserActionKind } from "./UserActionDialogs";

type Props = {
  id: string;
  onClose: () => void;
  onAction: (kind: UserActionKind, u: AdminUser) => void;
};

export default function UserDrawer({ id, onClose, onAction }: Props) {
  const q = useApiQuery(`admin-user:${id}`, () => getAdminUser(id));
  const user = q.data?.user;
  const isSeller = user?.role === "seller";
  const sq = useApiQuery(isSeller ? `admin-seller:${id}` : null, () =>
    getAdminSellerAnalytics(id),
  );

  const footer = user && (
    <>
      {(user.role === "user" ||
        (user.role === "seller" && user.sellerStatus !== "approved")) && (
        <Button
          onClick={() => onAction("promote", user)}
          className="cursor-pointer gap-1.5"
        >
          <Store />{" "}
          {user.role === "seller" ? "Approve as seller" : "Promote to seller"}
        </Button>
      )}
      {user.role !== "admin" &&
        (user.isBanned ? (
          <Button
            variant="outline"
            onClick={() => onAction("unban", user)}
            className="cursor-pointer gap-1.5"
          >
            <ShieldCheck /> Unban
          </Button>
        ) : (
          <Button
            variant="destructive"
            onClick={() => onAction("ban", user)}
            className="cursor-pointer gap-1.5"
          >
            <Ban /> Ban user
          </Button>
        ))}
    </>
  );

  const s = sq.data?.stats;
  const orders = (q.data?.orders ?? []).map(toOrderRow);

  return (
    <EntityDrawer
      title={isSeller ? "Seller details" : "User details"}
      description={user?.email}
      onClose={onClose}
      footer={footer}
    >
      {q.loading && !user ? (
        <div className="space-y-4">
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      ) : !user ? (
        <ErrorState message={q.error} onRetry={q.refetch} />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <PersonCell
              name={user.name}
              sub={user.email}
              image={user.profileImage}
            />
            <div className="flex flex-wrap gap-1.5">
              <StatusBadge status={user.role} />
              {user.sellerStatus && <StatusBadge status={user.sellerStatus} />}
              {user.isBanned && <StatusBadge status="banned" />}
            </div>
          </div>

          <DetailList
            items={[
              ["Phone", user.phone || "—"],
              ["Address", user.address || "—"],
              ...(user.businessName
                ? ([["Business", user.businessName]] as [string, string][])
                : []),
              ["Joined", fmtDate(user.createdAt)],
              ["Orders placed", q.data?.ordersCount ?? orders.length],
              [
                "Latest application",
                q.data?.latestApplication ? (
                  <StatusBadge
                    key="a"
                    status={q.data.latestApplication.status}
                  />
                ) : (
                  "None"
                ),
              ],
            ]}
          />

          {isSeller && (
            <section className="space-y-3">
              <h4 className="text-sm font-semibold">Shop performance</h4>
              {sq.loading && !s ? (
                <Skeleton className="h-24 rounded-xl" />
              ) : s ? (
                <DetailList
                  items={[
                    ["Listings", s.totalListings ?? 0],
                    ["Orders received", s.totalOrders ?? 0],
                    ["Revenue", formatPrice(s.totalRevenue ?? 0)],
                    [
                      "Rating",
                      s.totalReviews
                        ? `${(s.averageRating ?? 0).toFixed(1)} (${s.totalReviews})`
                        : "No reviews",
                    ],
                  ]}
                />
              ) : (
                <p className="text-sm text-muted-foreground">
                  Couldn&apos;t load seller stats.
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link
                    href={`/dashboard/admin/listings?status=all&sellerId=${id}`}
                  >
                    View listings
                  </Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link
                    href={`/dashboard/admin/orders?search=${encodeURIComponent(user.email)}`}
                  >
                    View sales
                  </Link>
                </Button>
              </div>
            </section>
          )}

          <section className="space-y-2">
            <h4 className="text-sm font-semibold">Latest orders as buyer</h4>
            {orders.length === 0 ? (
              <p className="text-sm text-muted-foreground">No orders yet.</p>
            ) : (
              <ul className="divide-y rounded-xl border text-sm">
                {orders.map((o) => (
                  <li
                    key={o.id}
                    className="flex items-center justify-between gap-3 px-4 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium">{o.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {shortId(o.id)} · {fmtDate(o.createdAt)}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-medium">{formatPrice(o.amount)}</p>
                      <StatusBadge status={o.status} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </EntityDrawer>
  );
}
