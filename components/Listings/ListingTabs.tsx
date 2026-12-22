"use client";

import { format } from "date-fns";
import RatingSummary from "@/components/Reviews/RatingSummary";
import ReviewCard from "@/components/Reviews/ReviewCard";
import EmptyState from "@/components/Shared/EmptyState";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CONDITION_OPTIONS } from "@/lib/listing-options";
import type { Listing } from "@/types/listing";
import type { Ratings, Review } from "@/types/review";

export default function ListingTabs({
  listing,
  reviews,
  ratings,
}: {
  listing: Listing;
  reviews: Review[];
  ratings: Ratings | null;
}) {
  const details = [
    [
      "Condition",
      CONDITION_OPTIONS.find((c) => c.value === listing.condition)?.label ??
        listing.condition,
    ],
    ["Category", listing.categoryId?.name],
    ["Location", listing.location],
    ["Listed on", format(new Date(listing.createdAt), "dd MMM yyyy")],
  ] as const;

  return (
    <Tabs defaultValue="description" className="gap-5">
      <TabsList variant="line" className="h-10 w-full justify-start border-b">
        <TabsTrigger value="description" className="flex-none px-4">
          Description
        </TabsTrigger>
        <TabsTrigger value="reviews" className="flex-none px-4">
          Reviews ({ratings?.totalReviews ?? reviews.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="description" className="space-y-6">
        <p className="whitespace-pre-line text-pretty text-base leading-relaxed">
          {listing.description}
        </p>
        <dl className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
          {details.map(([k, v]) => (
            <div
              key={k}
              className="flex justify-between gap-4 bg-card px-4 py-3 text-sm"
            >
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </TabsContent>

      <TabsContent value="reviews" className="space-y-4">
        {reviews.length === 0 ? (
          <EmptyState
            art="box"
            compact
            title="No reviews yet"
            description="Reviews appear after a buyer receives this item."
          />
        ) : (
          <>
            {ratings && <RatingSummary ratings={ratings} />}
            <div className="space-y-3">
              {reviews.map((r) => (
                <ReviewCard key={r._id} review={r} />
              ))}
            </div>
          </>
        )}
      </TabsContent>
    </Tabs>
  );
}
