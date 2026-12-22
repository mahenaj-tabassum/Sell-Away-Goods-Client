import { cn } from "@/lib/utils";

export default function CategoriesArt({ className }: { className?: string }) {
  const tiles = [
    { x: 78, y: 28, fill: "fill-card" },
    { x: 166, y: 28, fill: "fill-accent" },
    { x: 78, y: 104, fill: "fill-accent" },
    { x: 166, y: 104, fill: "fill-card" },
  ];
  return (
    <svg
      viewBox="0 0 320 200"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="160" cy="100" r="86" className="fill-fur" />
      {tiles.map((t, i) => (
        <g key={i}>
          <rect
            x={t.x}
            y={t.y}
            width="76"
            height="68"
            rx="10"
            className={cn(t.fill, "stroke-primary")}
            strokeWidth="3.5"
          />
          <circle
            cx={t.x + 38}
            cy={t.y + 28}
            r="12"
            className="fill-primary/20"
          />
          <rect
            x={t.x + 16}
            y={t.y + 50}
            width="44"
            height="6"
            rx="3"
            className="fill-primary/40"
          />
        </g>
      ))}
      <circle cx="160" cy="100" r="18" className="fill-sun" />
      <path
        d="M152 100 h16 M160 92 v16"
        className="stroke-card"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="40" cy="60" r="4" className="fill-primary/40" />
      <circle cx="284" cy="150" r="4" className="fill-sun/60" />
    </svg>
  );
}
