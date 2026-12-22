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
  title: "Payment cancelled",
  robots: { index: false },
};

export default async function PaymentCancelledPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { user, orderId, detail } = await loadPaymentContext(
    "/payment/cancelled",
    await searchParams,
  );
  const canRetry = !!orderId && isPayable(detail);

  return (
    <StatusScreen
      art={<PaymentStatusArt variant="cancelled" />}
      eyebrow="Payment cancelled"
      title="You haven't been charged"
      description={
        canRetry
          ? "You left the payment page, so nothing was charged. Your order is still open. Pay now, or come back any time from your orders."
          : "You left the payment page, so nothing was charged."
      }
    >
      {canRetry && orderId ? (
        <RetryPaymentButton orderId={orderId} label="Complete payment" />
      ) : (
        <Button asChild size="lg" className={ctaClass}>
          <Link href={ROUTES.browse}>Browse listings</Link>
        </Button>
      )}
      <Button asChild size="lg" variant="outline" className={outlineCtaClass}>
        <Link href={getOrderPath(user.role, orderId)}>My orders</Link>
      </Button>
    </StatusScreen>
  );
}
