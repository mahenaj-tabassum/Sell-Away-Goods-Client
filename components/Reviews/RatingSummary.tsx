import type { Ratings } from "@/types/review";
import StarRating from "./StarRating";

export default function RatingSummary({ ratings }: { ratings: Ratings }) {
  const total = ratings.totalReviews || 0;

  return (
    <div className="flex flex-col gap-6 rounded-xl border bg-card p-5 sm:flex-row sm:items-center">
      <div className="text-center sm:w-36">
        <p className="font-heading text-5xl font-bold">
          {ratings.averageRating.toFixed(1)}
        </p>
        <StarRating value={ratings.averageRating} size="md" className="mt-1" />
        <p className="mt-1 text-xs text-muted-foreground">
          {total} review{total === 1 ? "" : "s"}
        </p>
      </div>
      <ul className="flex-1 space-y-1.5">
        {([5, 4, 3, 2, 1] as const).map((n) => {
          const count = ratings.distribution?.[String(n) as "1"] ?? 0;
          const pct = total ? (count / total) * 100 : 0;
          return (
            <li key={n} className="flex items-center gap-3 text-xs">
              <span className="w-8 text-muted-foreground">{n} star</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full rounded-full bg-chart-2"
                  style={{ width: `${pct}%` }}
                />
              </span>
              <span className="w-6 text-right text-muted-foreground">
                {count}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
