export type RatingDistribution = Record<"1" | "2" | "3" | "4" | "5", number>;

export type Ratings = {
  averageRating: number;
  totalReviews: number;
  distribution: RatingDistribution;
};

export type Review = {
  _id: string;
  rating: number;
  comment?: string;
  createdAt: string;
  // The exact reviewer field isn't in the guide: ReviewCard tries all of these.
  reviewerId?: { name?: string; profileImage?: string | null } | string;
  reviewer?: { name?: string; profileImage?: string | null };
};

export type Testimonial = {
  id: string;
  rating: number;
  comment: string;
  name: string;
  image: string | null;
  seller: string;
};
