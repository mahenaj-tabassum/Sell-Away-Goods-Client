import Link from "next/link";
import EmptyBoxArt from "@/components/illustrations/EmptyBoxArt";
import NoResultsArt from "@/components/illustrations/NoResultsArt";
import { Button } from "@/components/ui/button";
import { ctaClass } from "@/lib/button-styles";
import { cn } from "@/lib/utils";

type Props = {
  art?: "box" | "search" | "none";
  title: string;
  description?: string;
  action?: { label: string; href?: string; onClick?: () => void };
  compact?: boolean;
  className?: string;
};

export default function EmptyState({
  art = "box",
  title,
  description,
  action,
  compact,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col items-center px-4 text-center",
        compact ? "py-8" : "rounded-xl border border-dashed bg-card py-14",
        className,
      )}
    >
      {art !== "none" && (
        <div className={compact ? "w-32" : "w-40 sm:w-44"}>
          {art === "search" ? <NoResultsArt /> : <EmptyBoxArt />}
        </div>
      )}
      <h3 className="mt-3 font-heading text-lg font-semibold">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-pretty text-sm text-muted-foreground">
          {description}
        </p>
      )}
      {action &&
        (action.href ? (
          <Button asChild className={cn(ctaClass, "mt-5 h-11")}>
            <Link href={action.href}>{action.label}</Link>
          </Button>
        ) : (
          <Button
            onClick={action.onClick}
            className={cn(ctaClass, "mt-5 h-11 cursor-pointer")}
          >
            {action.label}
          </Button>
        ))}
    </div>
  );
}
