import { cn } from "@/lib/utils";

export default function ComingSoonArt({ className }: { className?: string }) {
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
        rx="64"
        ry="7"
        className="fill-foreground/10"
      />

      {/* window */}
      <rect
        x="56"
        y="54"
        width="128"
        height="100"
        rx="10"
        className="fill-card stroke-primary"
        strokeWidth="4"
      />
      <path d="M56 76 H184" className="stroke-primary" strokeWidth="3" />
      <circle cx="70" cy="65" r="3" className="fill-sun" />
      <circle cx="82" cy="65" r="3" className="fill-primary/40" />
      <circle cx="94" cy="65" r="3" className="fill-primary/40" />

      {/* content blocks */}
      <rect
        x="70"
        y="90"
        width="40"
        height="40"
        rx="6"
        className="fill-accent"
      />
      <rect x="120" y="90" width="50" height="8" rx="4" className="fill-fur" />
      <rect x="120" y="106" width="36" height="8" rx="4" className="fill-fur" />
      <rect x="120" y="122" width="44" height="8" rx="4" className="fill-fur" />
      <rect x="70" y="138" width="100" height="6" rx="3" className="fill-fur" />

      {/* sparkle */}
      <path
        d="M192 40 L196 52 L208 56 L196 60 L192 72 L188 60 L176 56 L188 52 Z"
        className="fill-sun"
      />
      <circle cx="46" cy="120" r="3.5" className="fill-primary/40" />
    </svg>
  );
}
