import { cn } from "@/lib/utils";

const SHAPES = {
  sofa: {
    viewBox: "0 0 360 150",
    art: (
      <>
        <rect x="40" y="20" width="280" height="70" rx="20" />
        <rect x="0" y="55" width="56" height="75" rx="18" />
        <rect x="304" y="55" width="56" height="75" rx="18" />
        <rect x="30" y="80" width="300" height="50" rx="14" />
        <rect x="40" y="130" width="14" height="20" rx="4" />
        <rect x="306" y="130" width="14" height="20" rx="4" />
      </>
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
  chair: {
    viewBox: "0 0 200 190",
    art: (
      <>
        <rect x="30" y="10" width="140" height="100" rx="30" />
        <rect x="0" y="70" width="50" height="80" rx="20" />
        <rect x="150" y="70" width="50" height="80" rx="20" />
        <rect x="20" y="105" width="160" height="45" rx="14" />
        <rect x="30" y="150" width="10" height="36" rx="3" />
        <rect x="160" y="150" width="10" height="36" rx="3" />
      </>
    ),
  },
  plant: {
    viewBox: "0 0 120 240",
    art: (
      <>
        <ellipse cx="60" cy="40" rx="18" ry="34" />
        <ellipse
          cx="34"
          cy="62"
          rx="14"
          ry="28"
          transform="rotate(-30 34 62)"
        />
        <ellipse cx="86" cy="62" rx="14" ry="28" transform="rotate(30 86 62)" />
        <path d="M38 100h44l-6 40H44z" />
        <rect x="16" y="140" width="88" height="10" rx="5" />
        <rect x="26" y="150" width="8" height="86" />
        <rect x="86" y="150" width="8" height="86" />
      </>
    ),
  },
  shelf: {
    viewBox: "0 0 160 260",
    art: (
      <>
        <path
          fillRule="evenodd"
          d="M0 0h160v260H0zM10 10v70h140V10zM10 90v70h140V90zM10 170v80h140v-80z"
        />
        <rect x="22" y="30" width="14" height="50" />
        <rect x="40" y="40" width="12" height="40" />
        <rect x="100" y="110" width="40" height="50" />
        <rect x="30" y="200" width="50" height="50" />
      </>
    ),
  },
};

export type FurniturePiece = {
  name: keyof typeof SHAPES;
  className: string;
};

export default function FurnitureArt({ pieces }: { pieces: FurniturePiece[] }) {
  return (
    <>
      {pieces.map(({ name, className }) => (
        <svg
          key={name}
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
