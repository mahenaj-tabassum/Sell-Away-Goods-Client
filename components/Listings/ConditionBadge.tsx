import { Badge } from "@/components/ui/badge";
import { CONDITION_OPTIONS } from "@/lib/listing-options";
import { cn } from "@/lib/utils";
import type { Condition } from "@/types/listing";

const DOT: Record<Condition, string> = {
  new: "bg-primary",
  "like-new": "bg-chart-3",
  used: "bg-chart-2",
  refurbished: "bg-chart-4",
};

export default function ConditionBadge({
  condition,
  className,
}: {
  condition: Condition;
  className?: string;
}) {
  const label =
    CONDITION_OPTIONS.find((c) => c.value === condition)?.label ?? condition;
  return (
    <Badge
      className={cn(
        "h-6 gap-1.5 bg-card px-2.5 text-card-foreground ring-1 ring-border",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          DOT[condition] ?? "bg-muted-foreground",
        )}
      />
      {label}
    </Badge>
  );
}
