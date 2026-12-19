import { cn } from "@/lib/utils";

/** Very light dot pattern. Fades out toward the edges so it never feels busy. */
export default function DotGrid({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute text-primary/25 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)]",
        className,
      )}
    >
      <defs>
        <pattern
          id="sag-dot-grid"
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.4" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sag-dot-grid)" />
    </svg>
  );
}
