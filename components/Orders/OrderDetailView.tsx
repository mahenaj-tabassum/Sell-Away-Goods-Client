"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Ban,
  ImageOff,
  PackageCheck,
  Star,
  Truck,
  Undo2,
} from "lucide-react";
import { toast } from "react-toastify";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ConditionBadge from "@/components/Listings/ConditionBadge";
import RetryPaymentButton from "@/components/Payments/RetryPaymentButton";
import ReviewDialog from "@/components/Reviews/ReviewDialog";
import ConfirmDialog from "@/components/Shared/ConfirmDialog";
import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import { DetailsSkeleton } from "@/components/Shared/Skeletons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useApiQuery } from "@/hooks/useApiQuery";
import { ApiError } from "@/lib/api";
import { fmtDate, shortId } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import {
  cancelOrder,
  getOrder,
  markDelivered,
  markShipped,
  requestRefund,
} from "@/services/orders";
import OrderTimeline from "./OrderTimeline";
import ReceiptButton from "./ReceiptButton";

type Dialog = "cancel" | "deliver" | "ship" | "refund" | "review" | null;

export default function OrderDetailView({
  orderId,
  backHref,
  backLabel,
}: {
  orderId: string;
  backHref: string;
  backLabel: string;
}) {
  const q = useApiQuery(`order:${orderId}`, () => getOrder(orderId));
  const [dialog, setDialog] = useState<Dialog>(null);

  if (q.loading && !q.data) return <DetailsSkeleton />;
  if (q.status === 404)
    return (
      <EmptyState
        title="Order not found"
        description="It may not exist, or it belongs to another account."
        action={{ label: backLabel, href: backHref }}
      />
    );
  if (!q.data) return <ErrorState message={q.error} onRetry={q.refetch} />;

  const { order, listing, timeline, payment, actions: a, viewerRole } = q.data;
  const other = viewerRole === "seller" ? q.data.buyer : q.data.seller;
  const payable =
    viewerRole === "buyer" &&
    order.status === "pending" &&
    ["unpaid", "failed"].includes(order.paymentStatus);
  const noActions = !(
    payable ||
    a.canCancel ||
    a.canMarkDelivered ||
    a.canMarkShipped ||
    a.canRequestRefund ||
    a.canReview ||
    a.canDownloadReceipt
  );

  /** Runs an action; throws on failure so ConfirmDialog stays open */
  const run = (fn: () => Promise<unknown>, success: string) => async () => {
    try {
      await fn();
      toast.success(success);
      q.refetch();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Something went wrong.");
      if (e instanceof ApiError && e.status === 409) q.refetch(); // state changed under us
      throw e;
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" /> {backLabel}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-2xl font-bold sm:text-3xl">
            Order {shortId(order._id)}
          </h1>
          <StatusBadge status={order.status} />
          <StatusBadge status={order.paymentStatus} />
        </div>
        <p className="text-sm text-muted-foreground">
          Placed on {fmtDate(order.createdAt)}
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card className="gap-4 p-5">
            <h2 className="font-heading text-lg font-semibold">Item</h2>
            <div className="flex gap-4">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-muted">
                {listing.images?.[0] ? (
                  <Image
                    src={listing.images[0]}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                ) : (
                  <span className="grid size-full place-items-center text-muted-foreground">
                    <ImageOff />
                  </span>
                )}
              </div>
              <div className="min-w-0 space-y-2">
                <Link
                  href={`/listings/${listing._id}`}
                  className="line-clamp-2 font-semibold hover:text-primary"
                >
                  {listing.title}
                </Link>
                {listing.condition && (
                  <ConditionBadge condition={listing.condition} />
                )}
                <p className="text-sm text-muted-foreground">
                  {viewerRole === "seller" ? "Buyer" : "Seller"}:{" "}
                  <span className="font-medium text-foreground">
                    {other?.businessName || other?.name}
                  </span>
                </p>
              </div>
            </div>
          </Card>

          <Card className="gap-4 p-5">
            <h2 className="font-heading text-lg font-semibold">
              Order timeline
            </h2>
            <OrderTimeline timeline={timeline} current={order.status} />
          </Card>

          <Card className="gap-2 p-5">
            <h2 className="font-heading text-lg font-semibold">
              Shipping address
            </h2>
            <address className="text-sm not-italic leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">
                {order.shippingAddress?.fullName}
              </span>
              <br />
              {order.shippingAddress?.address}
              <br />
              {order.shippingAddress?.city}
              {order.shippingAddress?.postalCode
                ? `, ${order.shippingAddress.postalCode}`
                : ""}
              <br />
              {order.shippingAddress?.phone}
            </address>
          </Card>

          {order.refundRequest && (
            <Card className="gap-2 p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-heading text-lg font-semibold">
                  Refund request
                </h2>
                {order.refundRequest.status && (
                  <StatusBadge status={order.refundRequest.status} />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {order.refundRequest.reason}
              </p>
              {order.refundRequest.adminNote && (
                <p className="rounded-lg bg-muted px-3 py-2 text-sm">
                  <span className="font-semibold">Admin note: </span>
                  {order.refundRequest.adminNote}
                </p>
              )}
            </Card>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24">
          <Card className="gap-3 p-5">
            <h2 className="font-heading text-lg font-semibold">Payment</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Amount</dt>
                <dd className="font-heading text-xl font-bold text-primary">
                  {formatPrice(order.amount)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Status</dt>
                <dd>
                  <StatusBadge status={order.paymentStatus} />
                </dd>
              </div>
              {payment?.method && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Method</dt>
                  <dd className="capitalize">{payment.method}</dd>
                </div>
              )}
              {payment?.transactionId && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">Transaction</dt>
                  <dd className="truncate font-mono text-xs">
                    {payment.transactionId}
                  </dd>
                </div>
              )}
            </dl>
          </Card>

          <Card className="gap-3 p-5">
            <h2 className="font-heading text-lg font-semibold">Actions</h2>
            {noActions && (
              <p className="text-sm text-muted-foreground">
                No actions available for this order right now.
              </p>
            )}
            {a.refundInProgress && (
              <p className="rounded-lg bg-chart-2/15 px-3 py-2 text-sm">
                A refund request is being reviewed.
              </p>
            )}

            {payable && (
              <RetryPaymentButton orderId={order._id} label="Pay now" />
            )}
            {a.canMarkShipped && (
              <Button
                size="lg"
                onClick={() => setDialog("ship")}
                className="h-11 w-full cursor-pointer gap-2 rounded-xl"
              >
                <Truck /> Mark as shipped
              </Button>
            )}
            {a.canMarkDelivered && (
              <Button
                size="lg"
                onClick={() => setDialog("deliver")}
                className="h-11 w-full cursor-pointer gap-2 rounded-xl"
              >
                <PackageCheck /> Mark as delivered
              </Button>
            )}
            {a.canReview && (
              <Button
                size="lg"
                onClick={() => setDialog("review")}
                className="h-11 w-full cursor-pointer gap-2 rounded-xl bg-sun text-sun-foreground hover:bg-sun/90"
              >
                <Star /> Leave a review
              </Button>
            )}
            {a.canDownloadReceipt && <ReceiptButton orderId={order._id} full />}
            {a.canRequestRefund && (
              <Button
                variant="outline"
                onClick={() => setDialog("refund")}
                className="h-11 w-full cursor-pointer gap-2 rounded-xl"
              >
                <Undo2 /> Request refund
              </Button>
            )}
            {a.canCancel && (
              <Button
                variant="destructive"
                onClick={() => setDialog("cancel")}
                className="h-11 w-full cursor-pointer gap-2 rounded-xl"
              >
                <Ban /> Cancel order
              </Button>
            )}
          </Card>
        </aside>
      </div>

      <ConfirmDialog
        open={dialog === "cancel"}
        onOpenChange={(o) => !o && setDialog(null)}
        destructive
        title="Cancel this order?"
        description="This can't be undone. You haven't paid yet, so you won't be charged."
        confirmLabel="Yes, cancel order"
        cancelLabel="Keep order"
        onConfirm={run(() => cancelOrder(order._id), "Order cancelled")}
      />
      <ConfirmDialog
        open={dialog === "deliver"}
        onOpenChange={(o) => !o && setDialog(null)}
        title={
          viewerRole === "seller"
            ? "Mark this order as delivered?"
            : "Confirm you received the item?"
        }
        description={
          viewerRole === "seller"
            ? "Only confirm once the buyer has the item. The buyer can then leave a review."
            : "Only confirm once the item is in your hands. After this you can't request a refund, but you can leave a review."
        }
        confirmLabel={
          viewerRole === "seller"
            ? "Yes, it was delivered"
            : "Yes, I received it"
        }
        onConfirm={run(
          () => markDelivered(order._id),
          "Order marked as delivered",
        )}
      />
      <ConfirmDialog
        open={dialog === "ship"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Mark this order as shipped?"
        description="The buyer will be notified that the item is on its way."
        confirmLabel="Mark as shipped"
        onConfirm={run(() => markShipped(order._id), "Order marked as shipped")}
      />
      <ConfirmDialog
        open={dialog === "refund"}
        onOpenChange={(o) => !o && setDialog(null)}
        destructive
        title="Request a refund?"
        description="An admin will review your request. You can request a refund only once per order."
        confirmLabel="Send request"
        reason={{
          label: "Why do you want a refund?",
          placeholder: "Describe the problem (at least 10 characters)",
          minLength: 10,
          maxLength: 500,
        }}
        onConfirm={(reason) =>
          run(
            () => requestRefund(order._id, reason ?? ""),
            "Refund request sent",
          )()
        }
      />
      <ReviewDialog
        open={dialog === "review"}
        onOpenChange={(o) => !o && setDialog(null)}
        orderId={order._id}
        listingTitle={listing.title}
        onDone={q.refetch}
      />
    </div>
  );
}
