import { cn } from "@/lib/utils";

export default function NotificationsArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <circle cx="120" cy="98" r="84" className="fill-fur" />
      <ellipse cx="120" cy="180" rx="62" ry="7" className="fill-foreground/10" />

      {/* sound waves */}
      <path d="M62 76 q-9 14 0 28" fill="none" className="stroke-primary/40" strokeWidth="4" strokeLinecap="round" />
      <path d="M178 76 q9 14 0 28" fill="none" className="stroke-primary/40" strokeWidth="4" strokeLinecap="round" />

      {/* bell */}
      <circle cx="120" cy="36" r="7" className="fill-primary" />
      <path
        d="M120 42 C94 42 82 62 82 86 V110 L66 136 H174 L158 110 V86 C158 62 146 42 120 42 Z"
        className="fill-card stroke-primary"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M90 96 C90 74 102 56 120 56"
        fill="none"
        className="stroke-accent"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M104 146 a16 16 0 0 0 32 0 Z" className="fill-primary" />

      {/* badge */}
      <circle cx="162" cy="54" r="14" className="fill-sun" />
      <path
        d="M155 54 L160 59 L169 49"
        fill="none"
        className="stroke-card"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="52" r="4" className="fill-sun/60" />
      <circle cx="196" cy="140" r="3.5" className="fill-primary/40" />
    </svg>
  );
}