import { cn } from "@/lib/utils";

export default function EmptyBoxArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="120" cy="98" r="84" className="fill-fur" />
      <ellipse
        cx="120"
        cy="178"
        rx="62"
        ry="7"
        className="fill-foreground/10"
      />

      <path
        d="M70 100 H170 V150 a6 6 0 0 1 -6 6 H76 a6 6 0 0 1 -6 -6 Z"
        className="fill-card stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <polygon
        points="70,100 52,76 98,76 108,100"
        className="fill-accent stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <polygon
        points="170,100 188,76 142,76 132,100"
        className="fill-accent stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="92" y="118" width="56" height="8" rx="4" className="fill-fur" />
      <rect x="104" y="134" width="32" height="8" rx="4" className="fill-fur" />

      <path
        d="M120 30 V58 M104 38 L112 56 M136 38 L128 56"
        fill="none"
        className="stroke-primary/50"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="46" cy="132" r="3.5" className="fill-sun" />
      <circle cx="198" cy="64" r="4" className="fill-primary/40" />
    </svg>
  );
}
