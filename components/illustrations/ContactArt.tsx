import { cn } from "@/lib/utils";

export default function ContactArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 200"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="160" cy="100" r="86" className="fill-fur" />
      <ellipse
        cx="160"
        cy="176"
        rx="92"
        ry="6"
        className="fill-foreground/10"
      />

      <rect
        x="86"
        y="84"
        width="140"
        height="88"
        rx="10"
        className="fill-card stroke-primary"
        strokeWidth="4"
      />
      <path
        d="M92 92 L156 138 L220 92"
        fill="none"
        className="stroke-primary"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <rect
        x="196"
        y="30"
        width="86"
        height="50"
        rx="12"
        className="fill-primary"
      />
      <polygon points="214,80 226,80 212,96" className="fill-primary" />
      {[218, 239, 260].map((cx) => (
        <circle key={cx} cx={cx} cy="55" r="5" className="fill-card" />
      ))}

      <circle cx="54" cy="64" r="6" className="fill-sun" />
      <circle cx="290" cy="140" r="4" className="fill-primary/40" />
    </svg>
  );
}
