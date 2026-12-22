import { Check } from "lucide-react";
import { fmtDate } from "@/lib/order-utils";
import { cn } from "@/lib/utils";
import type { OrderStatus, OrderTimelineItem } from "@/types/order";

const FLOW: OrderStatus[] = ["pending", "confirmed", "shipped", "delivered"];
const LABEL: Record<OrderStatus, string> = {
  pending: "Order placed",
  confirmed: "Payment confirmed",
  shipped: "Shipped by seller",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

export default function OrderTimeline({
  timeline,
  current,
}: {
  timeline: OrderTimelineItem[];
  current: OrderStatus;
}) {
  const at = new Map(timeline.map((t) => [t.status, t.at]));
  const steps: OrderStatus[] = [...FLOW];
  if (current === "cancelled" || current === "refunded")
    steps.splice(
      timeline.some((t) => t.status === "confirmed") ? 2 : 1,
      steps.length,
      current,
    );

  return (
    <ol className="space-y-0">
      {steps.map((s, i) => {
        const when = at.get(s);
        const done = !!when || s === current;
        const bad = s === "cancelled" || s === "refunded";
        return (
          <li key={s} className="relative flex gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5",
                  done ? "bg-primary/40" : "bg-border",
                )}
              />
            )}
            <span
              className={cn(
                "z-10 grid size-8 shrink-0 place-items-center rounded-full border-2",
                done
                  ? bad
                    ? "border-destructive bg-destructive text-white"
                    : "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground",
              )}
            >
              {done ? (
                <Check className="size-4" />
              ) : (
                <span className="size-2 rounded-full bg-border" />
              )}
            </span>
            <div className="pt-1">
              <p
                className={cn(
                  "text-sm font-semibold",
                  !done && "text-muted-foreground",
                )}
              >
                {LABEL[s]}
              </p>
              {when && (
                <p className="text-xs text-muted-foreground">{fmtDate(when)}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
