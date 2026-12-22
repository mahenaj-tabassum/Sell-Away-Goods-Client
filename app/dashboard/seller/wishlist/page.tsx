import type { Metadata } from "next";
import { Suspense } from "react";
import WishlistGrid from "@/components/Listings/WishlistGrid";
import PageHeader from "@/components/Shared/PageHeader";
import { ListingGridSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Wishlist" };

export default function SellerWishlistPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Wishlist"
        description="Listings you saved for later."
      />
      <Suspense fallback={<ListingGridSkeleton count={6} />}>
        <WishlistGrid />
      </Suspense>
    </div>
  );
}
