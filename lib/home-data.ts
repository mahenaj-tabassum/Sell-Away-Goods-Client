import { cache } from "react";
import { getFeaturedListings } from "@/services/listings";

export const loadFeatured = cache((limit: number) =>
  getFeaturedListings(limit),
);
