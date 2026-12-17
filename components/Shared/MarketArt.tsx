import { cn } from "@/lib/utils";

/** Same idea as FurnitureArt: flat silhouettes in one colour, details at lower opacity. */
const SHAPES = {
  box: {
    viewBox: "0 0 160 140",
    art: (
      <>
        <rect x="10" y="44" width="140" height="92" rx="8" />
        <rect x="0" y="18" width="160" height="32" rx="8" />
        <rect x="68" y="18" width="24" height="118" className="opacity-50" />
        <rect
          x="104"
          y="84"
          width="32"
          height="8"
          rx="4"
          className="opacity-50"
        />
      </>
    ),
  },
  bag: {
    viewBox: "0 0 120 150",
    art: (
      <>
        <path d="M10 44h100l8 96a10 10 0 0 1-10 10H12a10 10 0 0 1-10-10z" />
        <path
          fillRule="evenodd"
          d="M36 44V32a24 24 0 0 1 48 0v12H74V32a14 14 0 0 0-28 0v12z"
        />
        <circle cx="60" cy="96" r="16" className="opacity-50" />
      </>
    ),
  },
  tag: {
    viewBox: "0 0 160 120",
    art: (
      <path
        fillRule="evenodd"
        d="M10 14A10 10 0 0 1 20 4h70l62 56-62 56H20a10 10 0 0 1-10-10zM28 60a10 10 0 1 0 20 0 10 10 0 1 0-20 0z"
      />
    ),
  },
  books: {
    viewBox: "0 0 160 130",
    art: (
      <>
        <rect x="10" y="92" width="140" height="30" rx="5" />
        <rect x="26" y="60" width="118" height="30" rx="5" />
        <rect x="4" y="28" width="130" height="30" rx="5" />
        <rect
          x="20"
          y="38"
          width="60"
          height="6"
          rx="3"
          className="opacity-50"
        />
        <rect
          x="42"
          y="70"
          width="50"
          height="6"
          rx="3"
          className="opacity-50"
        />
        <rect
          x="28"
          y="102"
          width="70"
          height="6"
          rx="3"
          className="opacity-50"
        />
      </>
    ),
  },
  heart: {
    viewBox: "0 0 100 90",
    art: (
      <path d="M50 88C10 58 0 38 0 24 0 10 10 0 25 0c10 0 20 6 25 14C55 6 65 0 75 0c15 0 25 10 25 24 0 14-10 34-50 64z" />
    ),
  },
} as const;

export type MarketPiece = {
  name: keyof typeof SHAPES;
  className: string;
};

export default function MarketArt({ pieces }: { pieces: MarketPiece[] }) {
  return (
    <>
      {pieces.map(({ name, className }, i) => (
        <svg
          key={`${name}-${i}`}
          viewBox={SHAPES[name].viewBox}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute fill-current text-fur",
            className,
          )}
        >
          {SHAPES[name].art}
        </svg>
      ))}
    </>
  );
}
