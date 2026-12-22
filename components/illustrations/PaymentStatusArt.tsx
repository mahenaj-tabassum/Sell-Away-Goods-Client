import { cn } from "@/lib/utils";

type Variant = "success" | "failed" | "cancelled";

const BADGE: Record<Variant, string> = {
  success: "fill-primary",
  failed: "fill-destructive",
  cancelled: "fill-sun",
};

export default function PaymentStatusArt({
  variant,
  className,
}: {
  variant: Variant;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 200"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="120" cy="98" r="84" className="fill-fur" />
      <ellipse
        cx="120"
        cy="180"
        rx="66"
        ry="7"
        className="fill-foreground/10"
      />

      {/* payment card */}
      <rect
        x="54"
        y="70"
        width="124"
        height="82"
        rx="11"
        className="fill-card stroke-primary"
        strokeWidth="4"
      />
      <rect x="54" y="90" width="124" height="16" className="fill-primary" />
      <rect x="68" y="122" width="34" height="8" rx="4" className="fill-fur" />
      <rect x="68" y="136" width="22" height="6" rx="3" className="fill-fur" />
      <rect
        x="140"
        y="122"
        width="24"
        height="18"
        rx="4"
        className="fill-accent stroke-primary"
        strokeWidth="2.5"
      />

      {/* status badge */}
      <circle cx="176" cy="64" r="26" className={BADGE[variant]} />
      {variant === "success" && (
        <path
          d="M164 64 L173 73 L189 54"
          fill="none"
          className="stroke-card"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {variant === "failed" && (
        <path
          d="M166 54 L186 74 M186 54 L166 74"
          className="stroke-card"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      )}
      {variant === "cancelled" && (
        <path
          d="M164 64 H188"
          className="stroke-card"
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}

      <circle cx="46" cy="52" r="5" className="fill-sun" />
      <circle cx="204" cy="140" r="3.5" className="fill-primary/40" />
    </svg>
  );
}
