import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BuyBox from "@/components/Listings/BuyBox";
import ListingGallery from "@/components/Listings/ListingGallery";
import ListingTabs from "@/components/Listings/ListingTabs";
import RelatedListings from "@/components/Listings/RelatedListings";
import SellerInfoCard from "@/components/Listings/SellerInfoCard";
import Breadcrumbs from "@/components/Shared/Breadcrumbs";
import PageContainer from "@/components/Shared/PageContainer";
import { ApiError } from "@/lib/api-shared";
import { getCategoryListings, getListing } from "@/services/listings";
import { getListingReviews, getSellerRatings } from "@/services/reviews";

// cache(): metadata and page share ONE request, so `views` is counted once
const loadListing = cache(async (id: string) => {
  try {
    return await getListing(id);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 400))
      return null;
    throw e;
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const listing = await loadListing((await params).id);
  if (!listing) return { title: "Listing not found" };
  return {
    title: listing.title,
    description: listing.description.slice(0, 155),
    openGraph: {
      images: listing.images?.[0] ? [listing.images[0]] : undefined,
    },
  };
}

export default async function ListingDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await loadListing(id);
  if (!listing) notFound();

  const categorySlug = listing.categoryId?.slug;
  const [reviewsRes, sellerRes, relatedRes] = await Promise.allSettled([
    getListingReviews(id),
    getSellerRatings(listing.sellerId._id),
    categorySlug
      ? getCategoryListings(categorySlug, { limit: 5 })
      : Promise.reject(),
  ]);

  const reviews = reviewsRes.status === "fulfilled" ? reviewsRes.value : null;
  const sellerRatings =
    sellerRes.status === "fulfilled" ? sellerRes.value : null;
  const related =
    relatedRes.status === "fulfilled"
      ? relatedRes.value.listings.filter((l) => l._id !== id).slice(0, 4)
      : [];

  return (
    <PageContainer>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Browse", href: "/browse" },
          ...(categorySlug
            ? [
                {
                  label: listing.categoryId.name,
                  href: `/categories/${categorySlug}`,
                },
              ]
            : []),
          { label: listing.title },
        ]}
      />

      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="lg:col-start-1">
          <ListingGallery images={listing.images ?? []} title={listing.title} />
        </div>

        <aside className="space-y-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="space-y-5 lg:sticky lg:top-24">
            <BuyBox listing={listing} />
            <SellerInfoCard seller={listing.sellerId} ratings={sellerRatings} />
          </div>
        </aside>

        <div className="lg:col-start-1">
          <ListingTabs
            listing={listing}
            reviews={reviews?.reviews ?? []}
            ratings={reviews?.ratings ?? null}
          />
        </div>
      </div>

      {categorySlug && (
        <RelatedListings
          listings={related}
          categoryName={listing.categoryId.name}
          categorySlug={categorySlug}
        />
      )}
    </PageContainer>
  );
}
