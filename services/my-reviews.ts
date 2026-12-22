import { apiFull, api, toQuery } from "@/lib/api";
import type { Meta } from "@/lib/api-shared";
import type { Ref } from "@/lib/order-utils";

export type MyReview = {
  _id: string;
  rating: number;
  comment?: string;
  createdAt: string;
  listing?: Ref;
  listingId?: Ref;
  seller?: Ref;
  sellerId?: Ref;
};

export async function getMyReviews(params: {
  rating?: string;
  sort?: string;
  page?: number;
  limit?: number;
}) {
  const r = await apiFull<{ reviews: MyReview[] }>(
    `/reviews/my${toQuery(params)}`,
  );
  return { reviews: r.data.reviews, meta: r.meta as Meta | undefined };
}

export const createReview = (
  orderId: string,
  rating: number,
  comment?: string,
) =>
  api("/reviews", {
    method: "POST",
    body: JSON.stringify({ orderId, rating, comment }),
  });
