import { cn } from "@/lib/utils";

type Props = { variant?: "pending" | "rejected"; className?: string };

export default function SellerReviewArt({
  variant = "pending",
  className,
}: Props) {
  const rejected = variant === "rejected";

  return (
    <svg
      viewBox="0 0 240 200"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="120" cy="98" r="84" className="fill-fur" />
      <ellipse
        cx="120"
        cy="182"
        rx="74"
        ry="7"
        className="fill-foreground/10"
      />

      {/* shop body */}
      <rect
        x="68"
        y="88"
        width="104"
        height="76"
        rx="6"
        className="fill-card stroke-primary"
        strokeWidth="4"
      />
      <rect
        x="86"
        y="112"
        width="28"
        height="52"
        rx="3"
        className="fill-accent"
      />
      <rect
        x="128"
        y="108"
        width="30"
        height="28"
        rx="3"
        className="fill-accent stroke-primary"
        strokeWidth="3"
      />

      {/* awning */}
      <path d="M60 88 L72 50 H168 L180 88 Z" className="fill-primary" />
      <polygon points="96,50 120,50 120,88 90,88" className="fill-accent" />
      <polygon points="144,50 168,50 180,88 150,88" className="fill-accent" />

      {/* status badge */}
      <circle
        cx="186"
        cy="48"
        r="22"
        className={rejected ? "fill-destructive" : "fill-sun"}
      />
      {rejected ? (
        <path
          d="M177 39 L195 57 M195 39 L177 57"
          className="stroke-card"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M186 36 V48 L194 54"
          fill="none"
          className="stroke-card"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      <path
        d="M40 70h10M45 65v10"
        className="stroke-primary/40"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="204" cy="140" r="3.5" className="fill-primary/40" />
    </svg>
  );
}
