import { BadgeCheck } from "lucide-react";
import StarRating from "@/components/Reviews/StarRating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";
import type { SellerRef } from "@/types/listing";
import type { Ratings } from "@/types/review";

export default function SellerInfoCard({
  seller,
  ratings,
}: {
  seller: SellerRef;
  ratings?: Ratings | null;
}) {
  const shop = seller.businessName || seller.name;
  const hasReviews = !!ratings && ratings.totalReviews > 0;

  return (
    <Card className="gap-4 p-5">
      <h2 className="font-heading text-base font-semibold">About the seller</h2>
      <div className="flex items-center gap-3">
        <Avatar size="lg" className="size-12">
          <AvatarImage src={seller.profileImage ?? undefined} alt="" />
          <AvatarFallback className="bg-accent font-semibold text-primary">
            {getInitials(shop)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate font-semibold">{shop}</p>
          {seller.businessName && seller.name !== seller.businessName && (
            <p className="truncate text-xs text-muted-foreground">
              {seller.name}
            </p>
          )}
        </div>
      </div>

      <p className="flex items-center gap-1.5 text-sm text-primary">
        <BadgeCheck className="size-4" /> Verified by Sell Away Goods
      </p>

      {hasReviews ? (
        <div className="flex items-center gap-2 text-sm">
          <StarRating value={ratings.averageRating} size="md" />
          <span className="font-semibold">
            {ratings.averageRating.toFixed(1)}
          </span>
          <span className="text-muted-foreground">
            ({ratings.totalReviews} reviews)
          </span>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No seller reviews yet</p>
      )}
    </Card>
  );
}
