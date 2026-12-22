import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import type { Review } from "@/types/review";
import StarRating from "./StarRating";

export default function ReviewCard({ review }: { review: Review }) {
  const who =
    review.reviewer ??
    (typeof review.reviewerId === "object" ? review.reviewerId : undefined);
  const name = who?.name ?? "Verified buyer";

  return (
    <article className="space-y-2 rounded-xl border bg-card p-4">
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={who?.profileImage ?? undefined} alt="" />
          <AvatarFallback className="bg-accent font-semibold text-primary">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="text-xs text-muted-foreground">
            {format(new Date(review.createdAt), "dd MMM yyyy")}
          </p>
        </div>
        <StarRating value={review.rating} />
      </div>
      {review.comment && (
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {review.comment}
        </p>
      )}
    </article>
  );
}
