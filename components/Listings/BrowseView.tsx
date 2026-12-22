import { notFound } from "next/navigation";
import EmptyState from "@/components/Shared/EmptyState";
import ErrorState from "@/components/Shared/ErrorState";
import PaginationBar from "@/components/Shared/PaginationBar";
import { ApiError } from "@/lib/api-shared";
import { countActiveFilters } from "@/lib/listing-options";
import { getCategories } from "@/services/categories";
import { getCategoryListings, getListings } from "@/services/listings";
import type { Category } from "@/types/category";
import type { ListingFilters as Filters } from "@/types/listing";
import ActiveFilters from "./ActiveFilters";
import BrowseToolbar from "./BrowseToolbar";
import ListingFilters from "./ListingFilters";
import ListingGrid from "./ListingGrid";

type Props = {
  filters: Filters;
  /** When set, listings come from /listings/category/:slug and the category filter is hidden */
  categorySlug?: string;
  basePath: string;
};

export default async function BrowseView({
  filters,
  categorySlug,
  basePath,
}: Props) {
  const [listingsResult, categoriesResult] = await Promise.allSettled([
    categorySlug
      ? getCategoryListings(categorySlug, filters)
      : getListings(filters),
    getCategories(),
  ]);

  if (listingsResult.status === "rejected") {
    const e = listingsResult.reason;
    if (
      e instanceof ApiError &&
      (e.status === 404 || e.status === 400) &&
      categorySlug
    )
      notFound();
  }

  const categories: Category[] =
    categoriesResult.status === "fulfilled" ? categoriesResult.value : [];
  const hideCategory = !!categorySlug;
  const hasFilters =
    countActiveFilters(new URLSearchParams(), true) === 0 &&
    Object.values({
      ...filters,
      page: undefined,
      limit: undefined,
      sort: undefined,
    }).some((v) => v !== undefined);

  const data =
    listingsResult.status === "fulfilled" ? listingsResult.value : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl border bg-card p-5">
          <ListingFilters categories={categories} hideCategory={hideCategory} />
        </div>
      </aside>

      <div className="min-w-0 space-y-5">
        <BrowseToolbar
          meta={data?.meta}
          categories={categories}
          hideCategory={hideCategory}
        />
        <ActiveFilters categories={categories} hideCategory={hideCategory} />

        {!data ? (
          <ErrorState
            title="Couldn't load listings"
            message={
              listingsResult.status === "rejected" &&
              listingsResult.reason instanceof ApiError
                ? listingsResult.reason.message
                : "Something went wrong while loading listings."
            }
          />
        ) : data.listings.length === 0 ? (
          <EmptyState
            art="search"
            title="No listings found"
            description={
              hasFilters
                ? "Try removing a filter or searching with different words."
                : "There are no listings here yet. Please check back soon."
            }
            action={
              hasFilters
                ? { label: "Clear all filters", href: basePath }
                : undefined
            }
          />
        ) : (
          <>
            <ListingGrid listings={data.listings} />
            {data.meta && <PaginationBar meta={data.meta} />}
          </>
        )}
      </div>
    </div>
  );
}
