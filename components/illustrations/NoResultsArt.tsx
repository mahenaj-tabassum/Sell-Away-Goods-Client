import { cn } from "@/lib/utils";

export default function NoResultsArt({ className }: { className?: string }) {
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

      {/* listing cards */}
      <rect
        x="46"
        y="56"
        width="62"
        height="78"
        rx="8"
        className="fill-card stroke-primary"
        strokeWidth="3.5"
      />
      <rect
        x="54"
        y="64"
        width="46"
        height="34"
        rx="4"
        className="fill-accent"
      />
      <rect x="54" y="106" width="36" height="6" rx="3" className="fill-fur" />
      <rect x="54" y="118" width="24" height="6" rx="3" className="fill-fur" />

      <rect
        x="118"
        y="70"
        width="62"
        height="78"
        rx="8"
        className="fill-card stroke-primary/50"
        strokeWidth="3.5"
      />
      <rect
        x="126"
        y="78"
        width="46"
        height="34"
        rx="4"
        className="fill-accent/70"
      />

      {/* magnifier */}
      <circle
        cx="140"
        cy="112"
        r="28"
        className="fill-card/80 stroke-primary"
        strokeWidth="6"
      />
      <path
        d="M161 133 L186 158"
        className="stroke-primary"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M131 103 L149 121 M149 103 L131 121"
        className="stroke-sun"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <circle cx="52" cy="40" r="5" className="fill-sun" />
      <circle cx="200" cy="50" r="3.5" className="fill-primary/40" />
    </svg>
  );
}
