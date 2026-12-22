import { cn } from "@/lib/utils";

export default function SellCtaArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="120" cy="98" r="84" className="fill-primary-foreground/10" />
      <ellipse cx="120" cy="178" rx="70" ry="7" className="fill-black/15" />

      {/* box */}
      <path
        d="M72 104 H168 V152 a6 6 0 0 1 -6 6 H78 a6 6 0 0 1 -6 -6 Z"
        className="fill-card"
      />
      <polygon points="72,104 54,80 100,80 110,104" className="fill-accent" />
      <polygon points="168,104 186,80 140,80 130,104" className="fill-accent" />
      <rect x="111" y="104" width="18" height="54" className="fill-sun" />

      {/* price tag */}
      <path d="M150 28 h34 l20 20 -28 28 -30 -28 z" className="fill-sun" />
      <circle cx="164" cy="40" r="4" className="fill-card" />

      {/* coins */}
      <ellipse cx="44" cy="150" rx="22" ry="7" className="fill-sun" />
      <ellipse cx="44" cy="141" rx="22" ry="7" className="fill-card" />
      <ellipse cx="44" cy="132" rx="22" ry="7" className="fill-sun" />
    </svg>
  );
}
