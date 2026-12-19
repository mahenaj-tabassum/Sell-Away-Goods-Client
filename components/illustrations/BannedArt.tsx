import { cn } from "@/lib/utils";

export default function BannedArt({ className }: { className?: string }) {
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
        rx="66"
        ry="7"
        className="fill-foreground/10"
      />

      {/* person */}
      <path
        d="M72 178 C72 142 92 126 114 126 C136 126 156 142 156 178 Z"
        className="fill-card stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle
        cx="114"
        cy="92"
        r="24"
        className="fill-accent stroke-primary"
        strokeWidth="4"
      />

      {/* ban badge */}
      <circle cx="162" cy="70" r="28" className="fill-destructive" />
      <circle
        cx="162"
        cy="70"
        r="16"
        fill="none"
        className="stroke-card"
        strokeWidth="4.5"
      />
      <path
        d="M151 59 L173 81"
        className="stroke-card"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      <circle cx="52" cy="70" r="6" className="fill-sun" />
      <path
        d="M196 138h10M201 133v10"
        className="stroke-primary/40"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
