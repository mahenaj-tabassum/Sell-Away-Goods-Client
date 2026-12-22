import { cn } from "@/lib/utils";
import type { Listing } from "@/types/listing";
import ListingCard from "./ListingCard";

export default function ListingGrid({
  listings,
  className,
}: {
  listings: Listing[];
  className?: string;
}) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {listings.map((l, i) => (
        <ListingCard key={l._id} listing={l} priority={i < 3} />
      ))}
    </div>
  );
}
