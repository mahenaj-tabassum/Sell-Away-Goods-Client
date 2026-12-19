import type { CategoryRef } from "./category";

export type Condition = "new" | "like-new" | "used" | "refurbished";
export type ListingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "sold"
  | "active";
export type ListingSort =
  | "newest"
  | "oldest"
  | "price_asc"
  | "price_desc"
  | "views";

export type SellerRef = {
  _id: string;
  name: string;
  profileImage?: string | null;
  businessName?: string;
};

export type Listing = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: Condition;
  location: string;
  isFeatured: boolean;
  views: number;
  status?: ListingStatus;
  removalReason?: string;
  rejectionReason?: string;
  createdAt: string;
  categoryId: CategoryRef;
  sellerId: SellerRef;
};

/** Query params of GET /listings: all optional */
export type ListingFilters = {
  search?: string;
  category?: string;
  minPrice?: number | string;
  maxPrice?: number | string;
  condition?: Condition[] | string;
  location?: string;
  sort?: ListingSort;
  page?: number;
  limit?: number;
};

/** Body of POST /listings */
export type ListingInput = {
  title: string;
  description: string;
  price: number;
  categoryId: string;
  condition: Condition;
  location: string;
  images: string[];
};

export type MyListingsCounts = {
  pending: number;
  approved: number;
  rejected: number;
  sold: number;
  active: number;
};
