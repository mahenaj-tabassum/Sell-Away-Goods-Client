import { cn } from "@/lib/utils";

export default function AssistantArt({ className }: { className?: string }) {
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

      {/* chat bubble with tail */}
      <path
        d="M80 128 V158 L114 130"
        className="fill-card stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="56"
        y="46"
        width="128"
        height="88"
        rx="18"
        className="fill-card stroke-primary"
        strokeWidth="4"
      />
      <rect x="85" y="128" width="26" height="8" className="fill-card" />

      {/* antenna */}
      <path
        d="M120 46 V32"
        className="stroke-primary"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="120" cy="26" r="7" className="fill-sun" />

      {/* face */}
      <circle cx="98" cy="84" r="6" className="fill-primary" />
      <circle cx="142" cy="84" r="6" className="fill-primary" />
      <path
        d="M98 106 Q120 124 142 106"
        fill="none"
        className="stroke-primary"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* mini listing card */}
      <rect
        x="150"
        y="122"
        width="54"
        height="46"
        rx="8"
        className="fill-accent stroke-primary"
        strokeWidth="3.5"
      />
      <rect
        x="157"
        y="129"
        width="40"
        height="18"
        rx="4"
        className="fill-card"
      />
      <rect
        x="157"
        y="153"
        width="24"
        height="6"
        rx="3"
        className="fill-primary"
      />

      <path
        d="M44 64 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z"
        className="fill-sun"
      />
      <circle cx="200" cy="64" r="4" className="fill-primary/40" />
      <circle cx="40" cy="140" r="3.5" className="fill-sun/60" />
    </svg>
  );
}
