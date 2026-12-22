import { toQuery } from "@/lib/api-shared";
import { publicApiFull } from "@/lib/public-api";
import type { Category } from "@/types/category";
import type { Listing, ListingFilters } from "@/types/listing";

export async function getListings(filters: ListingFilters) {
  const res = await publicApiFull<{ listings: Listing[] }>(
    `/listings${toQuery(filters)}`,
  );
  return { listings: res.data.listings, meta: res.meta };
}

/** Category comes from the URL, so drop it from the filters */
export async function getCategoryListings(
  slug: string,
  filters: ListingFilters,
) {
  const { category: _category, ...rest } = filters;
  void _category;
  const res = await publicApiFull<{ category: Category; listings: Listing[] }>(
    `/listings/category/${encodeURIComponent(slug)}${toQuery(rest)}`,
  );
  return {
    listings: res.data.listings,
    meta: res.meta,
    category: res.data.category,
  };
}

export async function getFeaturedListings(limit = 8) {
  const res = await publicApiFull<{ listings: Listing[] }>(
    `/listings/featured${toQuery({ limit })}`,
  );
  return res.data.listings;
}

/** Note: this endpoint increments `views` */
export async function getListing(id: string) {
  const res = await publicApiFull<{ listing: Listing }>(
    `/listings/${encodeURIComponent(id)}`,
  );
  return res.data.listing;
}
