"use client";

import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiQuery } from "@/hooks/useApiQuery";
import { getMyListing } from "@/services/seller-listings";
import ListingForm from "./ListingForm";

export default function EditListingLoader({ id }: { id: string }) {
  const q = useApiQuery(`my-listing:${id}`, () => getMyListing(id));

  if (q.loading && !q.data)
    return (
      <div className="max-w-3xl space-y-6">
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  if (q.status === 404 || q.status === 403)
    return (
      <EmptyState
        art="search"
        title="Listing not found"
        description="It may have been deleted, or it isn't yours."
        action={{
          label: "Back to my listings",
          href: "/dashboard/seller/listings",
        }}
      />
    );
  if (!q.data) return <ErrorState message={q.error} onRetry={q.refetch} />;
  return <ListingForm mode="edit" listing={q.data} />;
}
