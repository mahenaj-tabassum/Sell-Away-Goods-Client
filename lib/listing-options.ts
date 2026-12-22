import type { Condition, ListingFilters, ListingSort } from "@/types/listing";

export const PAGE_SIZE = 12;

export const CONDITION_OPTIONS: { value: Condition; label: string }[] = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like new" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
];

export const SORT_OPTIONS: { value: ListingSort; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "views", label: "Most popular" },
];

export const FILTER_KEYS = [
  "search",
  "category",
  "condition",
  "minPrice",
  "maxPrice",
  "location",
] as const;

type RawParams = Record<string, string | string[] | undefined>;
const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

const toNumber = (v?: string) => {
  if (v === undefined || v.trim() === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
};

/** Cleans untrusted URL params into the query sent to the API. */
export function parseListingFilters(sp: RawParams): ListingFilters {
  const sort = first(sp.sort) as ListingSort | undefined;
  const validConditions = new Set<string>(
    CONDITION_OPTIONS.map((c) => c.value),
  );
  const condition = (first(sp.condition) ?? "")
    .split(",")
    .filter((c): c is Condition => validConditions.has(c));

  return {
    search: first(sp.search)?.trim() || undefined,
    category: first(sp.category) || undefined,
    minPrice: toNumber(first(sp.minPrice)),
    maxPrice: toNumber(first(sp.maxPrice)),
    condition: condition.length ? condition : undefined,
    location: first(sp.location)?.trim() || undefined,
    sort: SORT_OPTIONS.some((s) => s.value === sort) ? sort : undefined,
    page: Math.max(1, parseInt(first(sp.page) ?? "1", 10) || 1),
    limit: PAGE_SIZE,
  };
}

export function countActiveFilters(
  sp: { get(key: string): string | null },
  skipCategory = false,
) {
  return FILTER_KEYS.filter(
    (k) => !(skipCategory && k === "category") && !!sp.get(k),
  ).length;
}
