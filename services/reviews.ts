import { publicApiFull } from "@/lib/public-api";
import type { Ratings, Review } from "@/types/review";

export async function getListingReviews(listingId: string) {
  const res = await publicApiFull<{ ratings: Ratings; reviews: Review[] }>(
    `/reviews/listing/${encodeURIComponent(listingId)}`,
  );
  return res.data;
}

export async function getSellerRatings(sellerId: string) {
  const res = await publicApiFull<{ ratings: Ratings }>(
    `/reviews/seller/${encodeURIComponent(sellerId)}`,
  );
  return res.data.ratings;
}

export async function getSellerReviews(sellerId: string) {
  const res = await publicApiFull<{ ratings: Ratings; reviews: Review[] }>(
    `/reviews/seller/${encodeURIComponent(sellerId)}`,
  );
  return res.data;
}
