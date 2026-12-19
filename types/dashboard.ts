export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";

/** Normalised shape the UI uses */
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

/** Raw response of GET /analytics/user (Backend Guide §5.14) */
export type UserAnalyticsResponse = {
  currency?: string;
  stats: {
    totalOrders: number;
    totalSpent: number;
    wishlistCount: number;
    ordersByStatus?: Record<string, number>;
  };
  recentOrders: Array<
    Partial<RecentOrder> & {
      listing?: { title?: string };
      listingId?: { title?: string } | string;
    }
  >;
  recentReviews: Array<
    Partial<RecentReview> & {
      listing?: { title?: string };
      listingId?: { title?: string } | string;
    }
  >;
};
