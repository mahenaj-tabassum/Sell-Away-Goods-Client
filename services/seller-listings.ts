import { api, apiFull, toQuery } from "@/lib/api";
import type { Meta } from "@/lib/api-shared";
import type { Distribution } from "@/lib/analytics-utils";
import type { RawOrder } from "@/lib/order-utils";
import type { Listing, ListingInput, MyListingsCounts } from "@/types/listing";

export async function getMyListings(params: {
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  const r = await apiFull<{
    listings: Listing[];
    counts?: Partial<MyListingsCounts>;
  }>(`/listings/my${toQuery(params)}`);
  return { ...r.data, meta: r.meta as Meta | undefined };
}

export async function getMyListing(id: string) {
  const d = await api<{ listing?: Listing } & Partial<Listing>>(
    `/listings/my/${encodeURIComponent(id)}`,
  );
  return (d.listing ?? d) as Listing;
}

export const createListing = (body: ListingInput) =>
  api("/listings", { method: "POST", body: JSON.stringify(body) });
export const updateListing = (id: string, body: ListingInput) =>
  api(`/listings/${id}`, { method: "PATCH", body: JSON.stringify(body) });
export const deleteListing = (id: string) =>
  api(`/listings/${id}`, { method: "DELETE" });

export type SellerAnalytics = {
  stats: {
    totalListings?: number;
    activeListings?: number;
    pendingListings?: number;
    soldListings?: number;
    rejectedListings?: number;
    totalViews?: number;
    totalOrders?: number;
    totalRevenue?: number;
    pendingShipments?: number;
    averageRating?: number;
    totalReviews?: number;
  };
  listingStatusDistribution?: Distribution;
  monthlyTrends?: { month: string; orders: number; revenue: number }[];
  recentOrders?: RawOrder[];
};

export const getSellerAnalytics = (months: number) =>
  api<SellerAnalytics>(`/analytics/seller?months=${months}`);
