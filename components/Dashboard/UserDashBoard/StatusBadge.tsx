import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STYLES: Record<string, string> = {
  pending: "bg-chart-2/15 text-chart-2",
  unpaid: "bg-chart-2/15 text-chart-2",
  confirmed: "bg-primary/15 text-primary",
  paid: "bg-primary/15 text-primary",
  shipped: "bg-chart-4/20 text-foreground",
  delivered: "bg-primary text-primary-foreground",
  cancelled: "bg-destructive/10 text-destructive",
  failed: "bg-destructive/10 text-destructive",
  refunded: "bg-muted text-muted-foreground",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <Badge className={cn("capitalize", STYLES[status] ?? STYLES.refunded)}>
      {status}
    </Badge>
  );
}
