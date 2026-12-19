import { cn } from "@/lib/utils";

/**
 * Pre-owned goods silhouettes. Same flat style as MarketArt:
 * one colour (text-fur), cut-outs show the background through.
 */
const SHAPES = {
  phone: {
    viewBox: "0 0 100 190",
    art: (
      <>
        <path
          fillRule="evenodd"
          d="M24 0h52a16 16 0 0 1 16 16v158a16 16 0 0 1-16 16H24A16 16 0 0 1 8 174V16A16 16 0 0 1 24 0zM22 18h56a4 4 0 0 1 4 4v146a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4z"
        />
        <rect x="28" y="34" width="44" height="44" rx="6" />
        <rect x="28" y="90" width="44" height="8" rx="4" />
        <rect x="28" y="106" width="28" height="8" rx="4" />
        <rect x="28" y="132" width="44" height="22" rx="8" />
      </>
    ),
  },
  laptop: {
    viewBox: "0 0 220 140",
    art: (
      <>
        <path
          fillRule="evenodd"
          d="M35 0h150a10 10 0 0 1 10 10v90H25V10A10 10 0 0 1 35 0zM37 8h146a4 4 0 0 1 4 4v80H33V12a4 4 0 0 1 4-4z"
        />
        <rect x="52" y="28" width="60" height="8" rx="4" />
        <rect x="52" y="46" width="96" height="8" rx="4" />
        <rect x="52" y="64" width="44" height="8" rx="4" />
        <path d="M0 108h220l-8 20a8 8 0 0 1-7 4H15a8 8 0 0 1-7-4z" />
      </>
    ),
  },
  bike: {
    viewBox: "0 0 240 150",
    art: (
      <>
        <circle
          cx="45"
          cy="105"
          r="38"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
        />
        <circle
          cx="195"
          cy="105"
          r="38"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
        />
        <circle cx="45" cy="105" r="6" />
        <circle cx="195" cy="105" r="6" />
        <circle cx="100" cy="105" r="8" />
        <path
          d="M45 105 L100 105 L145 55 L85 55 Z M100 105 L85 55 M145 55 L195 105 M145 55 L150 33 M138 31h24 M73 46h26"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  camera: {
    viewBox: "0 0 160 120",
    art: (
      <>
        <rect x="52" y="6" width="56" height="26" rx="8" />
        <path
          fillRule="evenodd"
          d="M14 22h132a14 14 0 0 1 14 14v70a14 14 0 0 1-14 14H14A14 14 0 0 1 0 106V36A14 14 0 0 1 14 22zM46 71a34 34 0 1 0 68 0a34 34 0 1 0-68 0zM20 34h14a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3z"
        />
        <circle cx="80" cy="71" r="20" />
      </>
    ),
  },
  books: {
    viewBox: "0 0 160 130",
    art: (
      <>
        <rect x="10" y="92" width="140" height="30" rx="5" />
        <rect x="26" y="60" width="118" height="30" rx="5" />
        <rect x="4" y="28" width="130" height="30" rx="5" />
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
  lamp: {
    viewBox: "0 0 100 290",
    art: (
      <>
        <path d="M30 20h40l18 70H12z" />
        <rect x="47" y="90" width="6" height="170" />
        <ellipse cx="50" cy="270" rx="32" ry="10" />
      </>
    ),
  },
} as const;

export type GoodsPiece = {
  name: keyof typeof SHAPES;
  className: string;
};

export default function GoodsArt({ pieces }: { pieces: GoodsPiece[] }) {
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
