import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StarRating({
  value,
  size = "sm",
  className,
}: {
  value: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dim = size === "lg" ? "size-5" : size === "md" ? "size-4" : "size-3.5";
  const rounded = Math.round(value);

  return (
    <span
      className={cn("inline-flex gap-0.5", className)}
      role="img"
      aria-label={`${value.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            dim,
            i < rounded ? "fill-chart-2 text-chart-2" : "text-border",
          )}
        />
      ))}
    </span>
  );
}
