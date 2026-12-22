"use client";

import { useRef, useState } from "react";
import { CreditCard } from "lucide-react";
import { toast } from "react-toastify";
import ProcessingOverlay from "@/components/Checkout/ProcessingOverlay";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api";
import { ctaClass } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import { initializePayment } from "@/services/payments";

export default function RetryPaymentButton({
  orderId,
  label = "Try payment again",
}: {
  orderId: string;
  label?: string;
}) {
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);

  const retry = async () => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      const { checkoutUrl } = await initializePayment(orderId);
      window.location.assign(checkoutUrl);
    } catch (e) {
      lock.current = false;
      setBusy(false);
      toast.error(
        e instanceof ApiError || e instanceof Error
          ? e.message
          : "Could not restart payment.",
      );
    }
  };

  return (
    <>
      {busy && <ProcessingOverlay message="Redirecting to secure payment…" />}
      <Button
        size="lg"
        disabled={busy}
        onClick={retry}
        className={cn(ctaClass, "cursor-pointer")}
      >
        <CreditCard /> {label}
      </Button>
    </>
  );
}
