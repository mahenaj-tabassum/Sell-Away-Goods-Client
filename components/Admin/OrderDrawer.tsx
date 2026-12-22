"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import OrderTimeline from "@/components/Orders/OrderTimeline";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ErrorState from "@/components/Shared/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiQuery } from "@/hooks/useApiQuery";
import { fmtDate, shortId } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import { getOrder } from "@/services/orders";
import DetailList from "./DetailList";
import EntityDrawer from "./EntityDrawer";

type Props = {
  id: string;
  onClose: () => void;
  onRefund: (
    mode: "approve" | "reject",
    orderId: string,
    label: string,
  ) => void;
};

export default function OrderDrawer({ id, onClose, onRefund }: Props) {
  const q = useApiQuery(`admin-order:${id}`, () => getOrder(id));
  const d = q.data;
  const label = `order ${shortId(id)}`;

  const footer = d?.actions.canResolveRefund && (
    <>
      <Button
        onClick={() => onRefund("approve", id, label)}
        className="cursor-pointer gap-1.5"
      >
        <Check /> Approve refund
      </Button>
      <Button
        variant="destructive"
        onClick={() => onRefund("reject", id, label)}
        className="cursor-pointer gap-1.5"
      >
        <X /> Reject refund
      </Button>
    </>
  );

  return (
    <EntityDrawer
      title={`Order ${shortId(id)}`}
      description={d?.listing.title}
      onClose={onClose}
      footer={footer}
    >
      {q.loading && !d ? (
        <div className="space-y-4">
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-56 rounded-xl" />
        </div>
      ) : !d ? (
        <ErrorState message={q.error} onRetry={q.refetch} />
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={d.order.status} />
            <StatusBadge status={d.order.paymentStatus} />
          </div>
          <DetailList
            items={[
              [
                "Item",
                <Link
                  key="l"
                  href={`/listings/${d.listing._id}`}
                  className="text-primary hover:underline"
                >
                  {d.listing.title}
                </Link>,
              ],
              ["Amount", formatPrice(d.order.amount)],
              [
                "Buyer",
                `${d.buyer.name}${d.buyer.email ? ` · ${d.buyer.email}` : ""}`,
              ],
              ["Seller", d.seller.businessName || d.seller.name],
              ["Placed", fmtDate(d.order.createdAt)],
              ...(d.payment
                ? ([
                    [
                      "Transaction",
                      <span key="t" className="font-mono text-xs">
                        {d.payment.transactionId}
                      </span>,
                    ],
                  ] as [string, React.ReactNode][])
                : []),
            ]}
          />

          {d.order.refundRequest && (
            <section className="space-y-2 rounded-xl border p-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold">Refund request</h4>
                {d.order.refundRequest.status && (
                  <StatusBadge status={d.order.refundRequest.status} />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {d.order.refundRequest.reason}
              </p>
              {d.order.refundRequest.adminNote && (
                <p className="rounded-lg bg-muted px-3 py-2 text-sm">
                  <strong>Admin note: </strong>
                  {d.order.refundRequest.adminNote}
                </p>
              )}
            </section>
          )}

          <section className="space-y-2">
            <h4 className="text-sm font-semibold">Shipping address</h4>
            <address className="text-sm not-italic leading-relaxed text-muted-foreground">
              {d.order.shippingAddress.fullName}
              <br />
              {d.order.shippingAddress.address}
              <br />
              {d.order.shippingAddress.city}
              {d.order.shippingAddress.postalCode
                ? `, ${d.order.shippingAddress.postalCode}`
                : ""}
              <br />
              {d.order.shippingAddress.phone}
            </address>
          </section>

          <section className="space-y-3">
            <h4 className="text-sm font-semibold">Timeline</h4>
            <OrderTimeline timeline={d.timeline} current={d.order.status} />
          </section>
        </>
      )}
    </EntityDrawer>
  );
}
