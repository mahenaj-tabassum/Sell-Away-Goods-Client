export type Category = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string | null;
  isActive: boolean;
  listingsCount?: number;
  createdAt?: string;
};

/** Populated inside a listing card */
export type CategoryRef = { _id?: string; name: string; slug: string };
