import { cn } from "@/lib/utils";

export default function BrowseArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 180"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="160" cy="92" r="78" className="fill-fur" />
      <ellipse
        cx="160"
        cy="170"
        rx="110"
        ry="6"
        className="fill-foreground/10"
      />

      {[
        { x: 40, y: 52, o: 1 },
        { x: 116, y: 36, o: 1 },
        { x: 192, y: 56, o: 1 },
      ].map(({ x, y }) => (
        <g key={x}>
          <rect
            x={x}
            y={y}
            width="76"
            height="98"
            rx="9"
            className="fill-card stroke-primary"
            strokeWidth="3.5"
          />
          <rect
            x={x + 8}
            y={y + 8}
            width="60"
            height="46"
            rx="5"
            className="fill-accent"
          />
          <rect
            x={x + 8}
            y={y + 64}
            width="44"
            height="6"
            rx="3"
            className="fill-fur"
          />
          <rect
            x={x + 8}
            y={y + 76}
            width="28"
            height="8"
            rx="4"
            className="fill-primary"
          />
        </g>
      ))}

      <path d="M236 28 h40 l22 22 -30 30 -32 -30 z" className="fill-sun" />
      <circle cx="252" cy="40" r="4" className="fill-card" />
      <circle cx="30" cy="40" r="4" className="fill-primary/40" />
      <circle cx="300" cy="130" r="3.5" className="fill-sun/60" />
    </svg>
  );
}
