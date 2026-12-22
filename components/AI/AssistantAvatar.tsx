import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AssistantAvatar({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-[10px] bg-primary text-primary-foreground",
        className,
      )}
    >
      <Sparkles className="size-4" strokeWidth={2.2} />
    </span>
  );
}
