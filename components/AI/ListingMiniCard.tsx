import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import ConditionBadge from "@/components/Listings/ConditionBadge";
import Thumb from "@/components/Shared/Thumb";
import { CONDITION_OPTIONS } from "@/lib/listing-options";
import { formatPrice } from "@/lib/utils";
import type { AssistantListing } from "@/types/assistant";

export default function ListingMiniCard({
  listing,
  onNavigate,
}: {
  listing: AssistantListing;
  onNavigate?: () => void;
}) {
  const image = listing.images?.[0] ?? listing.image;
  const validCondition = CONDITION_OPTIONS.some(
    (c) => c.value === listing.condition,
  );

  return (
    <Link
      href={`/listings/${listing._id}`}
      onClick={onNavigate}
      className="group/mini flex items-center gap-3 rounded-xl border bg-card p-2.5 transition-colors hover:border-primary"
    >
      <Thumb src={image} className="size-16 rounded-lg" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="line-clamp-1 font-heading text-sm font-semibold">
          {listing.title}
        </p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-heading text-sm font-bold text-primary">
            {formatPrice(Number(listing.price) || 0)}
          </span>
          {validCondition && listing.condition && (
            <ConditionBadge
              condition={listing.condition}
              className="h-5 px-2 text-[11px]"
            />
          )}
        </div>
        {listing.location && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3 shrink-0" />
            <span className="truncate">{listing.location}</span>
          </p>
        )}
      </div>
      <ArrowRight className="size-4 shrink-0 text-primary transition-transform group-hover/mini:translate-x-0.5" />
    </Link>
  );
}