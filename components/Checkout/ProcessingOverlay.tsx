import { LoaderCircle, Lock } from "lucide-react";

export default function ProcessingOverlay({ message }: { message: string }) {
  return (
    <div
      role="status"
      aria-live="assertive"
      className="fixed inset-0 z-[60] grid place-items-center bg-background/85 backdrop-blur-sm"
    >
      <div className="flex max-w-xs flex-col items-center gap-4 px-6 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-accent text-primary">
          <LoaderCircle className="size-8 animate-spin" />
        </span>
        <p className="font-heading text-lg font-semibold">{message}</p>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Lock className="size-3.5" /> Please don&apos;t close or refresh this
          page
        </p>
      </div>
    </div>
  );
}
