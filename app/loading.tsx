import { LoaderCircle, Tag } from "lucide-react";

export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="grid min-h-screen place-items-center bg-background"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative grid size-20 place-items-center">
          <LoaderCircle
            className="absolute size-20 animate-spin text-primary/30"
            strokeWidth={1.5}
          />
          <span className="grid size-11 animate-pulse place-items-center rounded-xl bg-primary text-primary-foreground">
            <Tag className="size-6" strokeWidth={2.2} />
          </span>
        </div>
        <p className="text-sm font-medium text-muted-foreground">Loading…</p>
        <span className="sr-only">Loading content, please wait</span>
      </div>
    </main>
  );
}
