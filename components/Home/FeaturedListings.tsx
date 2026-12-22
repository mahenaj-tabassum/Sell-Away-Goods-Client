import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ListingGrid from "@/components/Listings/ListingGrid";
import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import { ListingGridSkeleton } from "@/components/Shared/Skeletons";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";
import { loadFeatured } from "@/lib/home-data";
import { cn } from "@/lib/utils";
import type { Listing } from "@/types/listing";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export function FeaturedFallback() {
  return (
    <Section>
      <Skeleton className="mb-10 h-10 w-72" />
      <ListingGridSkeleton
        count={4}
        className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
      />
    </Section>
  );
}

export default async function FeaturedListings() {
  let listings: Listing[] = [];
  let failed = false;
  try {
    listings = await loadFeatured(8);
  } catch {
    failed = true;
  }

  return (
    <Section>
      <SectionHeading
        eyebrow="Handpicked for you"
        title="Featured listings"
        description="Reviewed by our team and ready to ship from verified sellers."
        action={
          <Button
            asChild
            variant="outline"
            className={cn(outlineCtaClass, "h-10 px-5 text-sm")}
          >
            <Link href={ROUTES.browse}>
              View all <ArrowRight />
            </Link>
          </Button>
        }
      />
      {failed ? (
        <ErrorState title="Couldn't load featured listings" />
      ) : listings.length === 0 ? (
        <EmptyState
          title="No featured listings yet"
          description="Check back soon, or browse everything that's available."
          action={{ label: "Browse listings", href: ROUTES.browse }}
        />
      ) : (
        <ListingGrid listings={listings} className="xl:grid-cols-4" />
      )}
    </Section>
  );
}
