export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";

export type RecentOrder = {
  _id: string;
  listingTitle: string;
  amount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type RecentReview = {
  _id: string;
  listingTitle: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type UserOverviewData = {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  recentOrders: RecentOrder[];
  recentReviews: RecentReview[];
};
