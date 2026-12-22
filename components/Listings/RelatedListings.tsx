import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Listing } from "@/types/listing";
import ListingGrid from "./ListingGrid";

export default function RelatedListings({
  listings,
  categoryName,
  categorySlug,
}: {
  listings: Listing[];
  categoryName: string;
  categorySlug: string;
}) {
  if (listings.length === 0) return null;

  return (
    <section className="mt-16 space-y-5">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          More in {categoryName}
        </h2>
        <Link
          href={`/categories/${categorySlug}`}
          className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          View all <ArrowRight className="size-4" />
        </Link>
      </div>
      <ListingGrid
        listings={listings}
        className="sm:grid-cols-2 xl:grid-cols-4"
      />
    </section>
  );
}
