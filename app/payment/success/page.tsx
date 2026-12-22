import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import PaymentStatusArt from "@/components/illustrations/PaymentStatusArt";
import AutoRefresh from "@/components/Payments/AutoRefresh";
import StatusScreen from "@/components/Shared/StatusScreen";
import { Button } from "@/components/ui/button";
import { ctaClass, outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";
import { getOrderPath } from "@/lib/navigation";
import { loadPaymentContext } from "@/lib/payment-page";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Payment status",
  robots: { index: false },
};

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { user, orderId, detail, transactionId } = await loadPaymentContext(
    "/payment/success",
    await searchParams,
  );
  if (!orderId) redirect(getOrderPath(user.role));

  const ordersHref = getOrderPath(user.role, orderId);
  const buttons = (
    <>
      <Button asChild size="lg" className={ctaClass}>
        <Link href={ordersHref}>View my order</Link>
      </Button>
      <Button asChild size="lg" variant="outline" className={outlineCtaClass}>
        <Link href={ROUTES.browse}>Continue shopping</Link>
      </Button>
    </>
  );

  // We couldn't load the order (wrong account, or the API is down)
  if (!detail) {
    return (
      <StatusScreen
        art={<PaymentStatusArt variant="success" />}
        eyebrow="Payment received"
        title="Thanks for your purchase"
        description="We couldn't load the order details right now. Check your orders for the latest status."
      >
        {buttons}
      </StatusScreen>
    );
  }

  const { order, listing, payment } = detail;
  const confirmed =
    order.paymentStatus === "paid" &&
    ["confirmed", "shipped", "delivered"].includes(order.status);

  if (confirmed) {
    const txn = payment?.transactionId ?? transactionId;
    return (
      <StatusScreen
        art={<PaymentStatusArt variant="success" />}
        eyebrow="Payment successful"
        title="Your order is confirmed"
        description={
          <div className="space-y-5">
            <p>
              The seller has been notified and will ship your item soon. You can
              follow it from your orders.
            </p>
            <dl className="space-y-2 rounded-xl border bg-card p-4 text-left text-sm text-card-foreground">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Order</dt>
                <dd className="font-semibold">
                  #{order._id.slice(-6).toUpperCase()}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Item</dt>
                <dd className="truncate font-medium">{listing.title}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Amount paid</dt>
                <dd className="font-semibold text-primary">
                  {formatPrice(order.amount)}
                </dd>
              </div>
              {txn && (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Transaction</dt>
                  <dd className="truncate font-mono text-xs">{txn}</dd>
                </div>
              )}
            </dl>
          </div>
        }
      >
        {buttons}
      </StatusScreen>
    );
  }

  if (order.status === "cancelled" || order.status === "refunded") {
    return (
      <StatusScreen
        art={<PaymentStatusArt variant="failed" />}
        eyebrow={`Order ${order.status}`}
        title="This order is no longer active"
        description="If you were charged, the amount will be returned to your payment method. Contact us if you need help."
      >
        {buttons}
      </StatusScreen>
    );
  }

  // Paid at Stripe but our server hasn't confirmed yet: poll a few times
  return (
    <StatusScreen
      art={<PaymentStatusArt variant="success" />}
      eyebrow="Almost there"
      title="We're confirming your payment"
      description="This usually takes a few seconds. This page updates by itself. If it takes longer, check your orders: you won't be charged twice."
    >
      <AutoRefresh />
      {buttons}
    </StatusScreen>
  );
}
