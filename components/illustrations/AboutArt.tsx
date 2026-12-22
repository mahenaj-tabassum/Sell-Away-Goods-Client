import { cn } from "@/lib/utils";

export default function AboutArt({ className }: { className?: string }) {
  const people = [
    { x: 92, head: 78, r: 15 },
    { x: 160, head: 70, r: 19 },
    { x: 228, head: 78, r: 15 },
  ];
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
        rx="104"
        ry="6"
        className="fill-foreground/10"
      />

      {people.map(({ x, head, r }) => (
        <g key={x}>
          <path
            d={`M${x - r * 2} 172 C${x - r * 2} 128 ${x - r} 116 ${x} 116 C${x + r} 116 ${x + r * 2} 128 ${x + r * 2} 172 Z`}
            className="fill-card stroke-primary"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle
            cx={x}
            cy={head + 14}
            r={r}
            className="fill-accent stroke-primary"
            strokeWidth="4"
          />
        </g>
      ))}

      {/* heart above the group */}
      <path
        d="M160 40 C146 30 140 24 140 17 C140 10 145 6 151 6 C155 6 158 8 160 11 C162 8 165 6 169 6 C175 6 180 10 180 17 C180 24 174 30 160 40 Z"
        className="fill-sun"
      />
      <circle cx="46" cy="70" r="4" className="fill-primary/40" />
      <circle cx="282" cy="140" r="4" className="fill-sun/60" />
    </svg>
  );
}
