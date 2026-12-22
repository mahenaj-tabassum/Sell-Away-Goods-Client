import type { Metadata } from "next";
import Link from "next/link";
import PaymentStatusArt from "@/components/illustrations/PaymentStatusArt";
import RetryPaymentButton from "@/components/Payments/RetryPaymentButton";
import StatusScreen from "@/components/Shared/StatusScreen";
import { Button } from "@/components/ui/button";
import { ctaClass, outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";
import { getOrderPath } from "@/lib/navigation";
import { isPayable, loadPaymentContext } from "@/lib/payment-page";

export const metadata: Metadata = {
  title: "Payment failed",
  robots: { index: false },
};

type Reason = {
  title: string;
  text: string;
  retry?: boolean;
  browse?: boolean;
};

const REASONS: Record<string, Reason> = {
  not_paid: {
    title: "Your payment wasn't completed",
    text: "The payment didn't go through, so you haven't been charged. You can try again.",
    retry: true,
  },
  item_unavailable: {
    title: "This item was just sold",
    text: "Someone else completed their purchase first. Your payment has been refunded automatically and may take a few days to show on your statement.",
    browse: true,
  },
  verification_failed: {
    title: "We couldn't verify your payment",
    text: "Please check your order before paying again. If you were charged, we'll sort it out. Contact us with your order number.",
  },
  verification_error: {
    title: "Something went wrong while verifying",
    text: "This was a problem on our side. Check your order to see its current status before trying again, so you aren't charged twice.",
  },
  payment_not_found: {
    title: "We couldn't find this payment",
    text: "We have no record of this payment attempt. If money left your account, contact support with your order number.",
  },
  invalid_request: {
    title: "That payment link isn't valid",
    text: "The link was incomplete or has expired. Start again from the listing.",
    browse: true,
  },
};

const FALLBACK: Reason = {
  title: "Your payment didn't go through",
  text: "Something went wrong. Check your order for its current status or try again from the listing.",
};

export default async function PaymentFailedPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { user, orderId, detail, reason } = await loadPaymentContext(
    "/payment/failed",
    await searchParams,
  );
  const r = (reason && REASONS[reason]) || FALLBACK;
  const canRetry = !!orderId && r.retry && isPayable(detail);

  return (
    <StatusScreen
      art={<PaymentStatusArt variant="failed" />}
      eyebrow="Payment failed"
      title={r.title}
      description={r.text}
    >
      {canRetry && orderId && <RetryPaymentButton orderId={orderId} />}
      {orderId && !canRetry && !r.browse && (
        <Button asChild size="lg" className={ctaClass}>
          <Link href={getOrderPath(user.role, orderId)}>Check my order</Link>
        </Button>
      )}
      {r.browse && (
        <Button asChild size="lg" className={ctaClass}>
          <Link href={ROUTES.browse}>Browse listings</Link>
        </Button>
      )}
      <Button asChild size="lg" variant="outline" className={outlineCtaClass}>
        <Link
          href={
            canRetry || r.browse
              ? getOrderPath(user.role, orderId)
              : ROUTES.contact
          }
        >
          {canRetry || r.browse ? "My orders" : "Contact support"}
        </Link>
      </Button>
    </StatusScreen>
  );
}
