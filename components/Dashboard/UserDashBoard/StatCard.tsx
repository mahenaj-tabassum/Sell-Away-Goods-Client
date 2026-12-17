import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="h-full flex-row items-center gap-4 p-5 transition-shadow hover:shadow-md">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-primary">
        <Icon className="size-6" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="truncate font-heading text-2xl font-bold tracking-tight">
          {value}
        </p>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
    </Card>
  );
}
