import { cn } from "@/lib/utils";

export default function AccessDeniedArt({ className }: { className?: string }) {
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

      {/* shield */}
      <path
        d="M120 32 L174 52 V98 C174 134 151 156 120 168 C89 156 66 134 66 98 V52 Z"
        className="fill-card stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M120 48 L160 62 V98 C160 124 143 142 120 153 C97 142 80 124 80 98 V62 Z"
        className="fill-accent"
      />

      {/* padlock */}
      <path
        d="M108 94 V86 a12 12 0 0 1 24 0 V94"
        fill="none"
        className="stroke-primary"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="100"
        y="94"
        width="40"
        height="32"
        rx="7"
        className="fill-primary"
      />
      <circle cx="120" cy="107" r="4.5" className="fill-card" />
      <rect
        x="118"
        y="108"
        width="4"
        height="10"
        rx="2"
        className="fill-card"
      />

      {/* small accents */}
      <circle cx="188" cy="60" r="7" className="fill-sun" />
      <path
        d="M50 72h10M55 67v10"
        className="stroke-primary/40"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="198" cy="138" r="3.5" className="fill-primary/40" />
      <circle cx="44" cy="130" r="3" className="fill-sun/50" />
    </svg>
  );
}
