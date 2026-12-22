import { api, apiFull, toQuery } from "@/lib/api";
import type { Meta } from "@/lib/api-shared";
import type { Listing } from "@/types/listing";

export type WishlistListing = Listing & { isAvailable?: boolean };

export const getWishlistIds = async () =>
  (await api<{ ids: string[] }>("/wishlist/ids", { handleErrors: false })).ids;

export const addToWishlist = (listingId: string) =>
  api(`/wishlist/${listingId}`, { method: "POST", handleErrors: false });

export const removeFromWishlist = (listingId: string) =>
  api(`/wishlist/${listingId}`, { method: "DELETE", handleErrors: false });

export async function getWishlist(page: number, limit = 12) {
  const r = await apiFull<
    | { listings?: WishlistListing[]; items?: WishlistListing[] }
    | WishlistListing[]
  >(`/wishlist${toQuery({ page, limit })}`);
  const d = r.data;
  const listings = Array.isArray(d) ? d : (d.listings ?? d.items ?? []);
  return { listings, meta: r.meta as Meta | undefined };
}
