"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert } from "lucide-react";
import { toast } from "react-toastify";
import { Field, SubmitButton, inputClass } from "@/components/Auth/FormFields";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ApiError } from "@/lib/api";
import {
  shippingSchema,
  type ShippingValues,
} from "@/lib/validations/checkout";
import { createOrder } from "@/services/orders";
import { initializePayment } from "@/services/payments";
import OrderSummary, { type CheckoutListing } from "./OrderSummary";
import ProcessingOverlay from "./ProcessingOverlay";

type Stage = "idle" | "order" | "payment";

const BLOCKING = new Set([
  "LISTING_UNAVAILABLE",
  "LISTING_ALREADY_SOLD",
  "CANNOT_BUY_OWN_LISTING",
]);
const FIELDS = ["fullName", "phone", "address", "city", "postalCode"] as const;

export default function CheckoutForm({
  listing,
  defaults,
}: {
  listing: CheckoutListing;
  defaults: ShippingValues;
}) {
  const [stage, setStage] = useState<Stage>("idle");
  const [blocked, setBlocked] = useState<string | null>(null);
  const lock = useRef(false); // stops double-clicks before React re-renders

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ShippingValues>({
    resolver: zodResolver(shippingSchema),
    defaultValues: defaults,
  });

  // Browser "Back" from Stripe restores this page from cache with the overlay still on
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        lock.current = false;
        setStage("idle");
      }
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const handleError = (e: unknown) => {
    if (e instanceof ApiError) {
      e.errors?.forEach(({ field, message }) => {
        const key = field.replace(
          /^shippingAddress\./,
          "",
        ) as (typeof FIELDS)[number];
        if (FIELDS.includes(key)) setError(key, { message });
      });
      if (e.code && BLOCKING.has(e.code)) setBlocked(e.message);
      if (e.code?.endsWith("RATE_LIMITED")) {
        toast.error(
          "You're doing that too fast. Please wait a minute and try again.",
        );
        return;
      }
      toast.error(e.message);
      return;
    }
    toast.error(
      e instanceof Error
        ? e.message
        : "Something went wrong. Please try again.",
    );
  };

  const onSubmit = async (values: ShippingValues) => {
    if (lock.current) return;
    lock.current = true;
    setStage("order");
    try {
      const orderId = await createOrder(listing.id, {
        ...values,
        postalCode: values.postalCode || undefined,
      });
      setStage("payment");
      const { checkoutUrl } = await initializePayment(orderId);
      window.location.assign(checkoutUrl); // overlay stays on while the browser navigates
    } catch (e) {
      lock.current = false;
      setStage("idle");
      handleError(e);
    }
  };

  return (
    <>
      {stage !== "idle" && (
        <ProcessingOverlay
          message={
            stage === "order"
              ? "Creating your order…"
              : "Redirecting to secure payment…"
          }
        />
      )}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Card className="p-6 sm:p-8">
          <h1 className="font-heading text-2xl font-bold">Shipping details</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Where should the seller send your item?
          </p>

          {blocked && (
            <p
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              <CircleAlert className="mt-0.5 size-4 shrink-0" /> {blocked}
            </p>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-6 space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Full name"
                id="fullName"
                error={errors.fullName?.message}
              >
                <Input
                  id="fullName"
                  autoComplete="name"
                  className={inputClass}
                  aria-invalid={!!errors.fullName}
                  {...register("fullName")}
                />
              </Field>
              <Field label="Phone" id="phone" error={errors.phone?.message}>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="01XXXXXXXXX"
                  className={inputClass}
                  aria-invalid={!!errors.phone}
                  {...register("phone")}
                />
              </Field>
            </div>

            <Field label="Address" id="address" error={errors.address?.message}>
              <Textarea
                id="address"
                rows={3}
                autoComplete="street-address"
                placeholder="House, road, area"
                className="min-h-24 rounded-xl bg-card px-4 py-3 text-base md:text-base"
                aria-invalid={!!errors.address}
                {...register("address")}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="City" id="city" error={errors.city?.message}>
                <Input
                  id="city"
                  autoComplete="address-level2"
                  className={inputClass}
                  aria-invalid={!!errors.city}
                  {...register("city")}
                />
              </Field>
              <Field
                label="Postal code (optional)"
                id="postalCode"
                error={errors.postalCode?.message}
              >
                <Input
                  id="postalCode"
                  autoComplete="postal-code"
                  className={inputClass}
                  aria-invalid={!!errors.postalCode}
                  {...register("postalCode")}
                />
              </Field>
            </div>

            <SubmitButton loading={stage !== "idle"} loadingText="Please wait…">
              Continue to payment
            </SubmitButton>
            {blocked && (
              <p className="text-center text-xs text-muted-foreground">
                This item can&apos;t be purchased right now.
              </p>
            )}
          </form>
        </Card>

        <aside className="lg:sticky lg:top-6">
          <OrderSummary listing={listing} />
        </aside>
      </div>
    </>
  );
}
