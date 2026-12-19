import { cn } from "@/lib/utils";

export default function ErrorArt({ className }: { className?: string }) {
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

      {/* box */}
      <path
        d="M72 110 H168 V160 a6 6 0 0 1 -6 6 H78 a6 6 0 0 1 -6 -6 Z"
        className="fill-card stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="111" y="110" width="18" height="56" className="fill-accent" />
      <polygon
        points="72,110 54,86 100,86 110,110"
        className="fill-accent stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <polygon
        points="168,110 186,86 140,86 130,110"
        className="fill-accent stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* warning */}
      <path
        d="M120 30 L148 80 H92 Z"
        className="fill-sun stroke-sun"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <rect x="118" y="48" width="4" height="18" rx="2" className="fill-card" />
      <circle cx="120" cy="72" r="3" className="fill-card" />

      <path
        d="M44 70h10M49 65v10"
        className="stroke-primary/40"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="200" cy="130" r="3.5" className="fill-primary/40" />
    </svg>
  );
}
