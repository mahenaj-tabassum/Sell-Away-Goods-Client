import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STYLES: Record<string, string> = {
  // pending-like
  pending: "bg-chart-2/15 text-chart-2",
  unpaid: "bg-chart-2/15 text-chart-2",
  requested: "bg-chart-2/15 text-chart-2",
  processing: "bg-chart-2/15 text-chart-2",
  // good
  confirmed: "bg-primary/15 text-primary",
  paid: "bg-primary/15 text-primary",
  approved: "bg-primary/15 text-primary",
  active: "bg-primary/15 text-primary",
  shipped: "bg-chart-4/20 text-foreground",
  delivered: "bg-primary text-primary-foreground",
  sold: "bg-primary text-primary-foreground",
  // bad
  cancelled: "bg-destructive/10 text-destructive",
  failed: "bg-destructive/10 text-destructive",
  rejected: "bg-destructive/10 text-destructive",
  banned: "bg-destructive/10 text-destructive",
  removed: "bg-destructive/10 text-destructive",
  // neutral
  refunded: "bg-muted text-muted-foreground",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <Badge className={cn("capitalize", STYLES[status] ?? STYLES.refunded)}>
      {status}
    </Badge>
  );
}
