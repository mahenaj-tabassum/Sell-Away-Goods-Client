import { cn } from "@/lib/utils";

export default function BecomeSellerArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 200"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="160" cy="100" r="86" className="fill-fur" />
      <ellipse
        cx="160"
        cy="178"
        rx="96"
        ry="6"
        className="fill-foreground/10"
      />

      {/* laptop */}
      <rect
        x="92"
        y="46"
        width="136"
        height="92"
        rx="9"
        className="fill-card stroke-primary"
        strokeWidth="4"
      />
      <path d="M72 148 H248 L240 162 H80 Z" className="fill-primary" />

      {/* listing card on screen */}
      <rect
        x="108"
        y="60"
        width="52"
        height="64"
        rx="6"
        className="fill-accent"
      />
      <rect
        x="114"
        y="66"
        width="40"
        height="28"
        rx="4"
        className="fill-card"
      />
      <rect
        x="114"
        y="100"
        width="28"
        height="5"
        rx="2.5"
        className="fill-primary/40"
      />
      <rect
        x="114"
        y="110"
        width="18"
        height="6"
        rx="3"
        className="fill-primary"
      />
      <rect x="172" y="66" width="44" height="6" rx="3" className="fill-fur" />
      <rect x="172" y="80" width="34" height="6" rx="3" className="fill-fur" />
      <rect x="172" y="94" width="40" height="6" rx="3" className="fill-fur" />

      {/* approved badge */}
      <circle cx="232" cy="52" r="22" className="fill-primary" />
      <path
        d="M222 52 L230 60 L243 44"
        fill="none"
        className="stroke-card"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M56 70 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z"
        className="fill-sun"
      />
      <circle cx="274" cy="136" r="4" className="fill-primary/40" />
    </svg>
  );
}
