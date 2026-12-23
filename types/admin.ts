import type { Distribution } from "@/lib/analytics-utils";
import type { Listing } from "./listing";

export type Person = {
  _id?: string;
  name?: string;
  email?: string;
  profileImage?: string | null;
  businessName?: string;
};

export type AdminListing = Listing & {
  isDeleted?: boolean;
  reviewedAt?: string;
  reviewedBy?: Person | string;
};

export type AdminUser = {
  _id: string;
  name: string;
  email: string;
  profileImage?: string | null;
  role: "user" | "seller" | "admin";
  sellerStatus?: "pending" | "approved" | "rejected" | null;
  isBanned?: boolean;
  phone?: string;
  address?: string;
  businessName?: string;
  businessDescription?: string;
  createdAt: string;
};

export type RawApplication = {
  _id: string;
  userId?: Person | string;
  user?: Person;
  businessName?: string;
  businessDescription?: string;
  nidOrDocument?: string;
  status: "pending" | "approved" | "rejected";
  // the reason field name isn't in the guide: three common names are tried
  rejectionReason?: string;
  reason?: string;
  adminNote?: string;
  createdAt: string;
  reviewedAt?: string;
};

export type RawPayment = {
  _id: string;
  transactionId: string;
  orderId?:
    | string
    | { _id?: string; buyerId?: Person | string; sellerId?: Person | string };
  amount: number;
  method?: string;
  status: "pending" | "paid" | "failed" | "refunded";
  createdAt: string;
  buyer?: Person;
  seller?: Person;
};

export type RawReview = {
  _id: string;
  rating: number;
  comment?: string;
  createdAt: string;
  reviewerId?: Person | string;
  reviewer?: Person;
  sellerId?: Person | string;
  seller?: Person;
  listingId?: { _id?: string; title?: string } | string;
  listing?: { _id?: string; title?: string };
};

export type AdminAnalytics = {
  stats: {
    totalUsers?: number;
    usersByRole?: Distribution;
    bannedUsers?: number;
    totalSellers?: number;
    sellersByStatus?: Distribution;
    totalListings?: number;
    totalOrders?: number;
    paidOrders?: number;
    totalRevenue?: number;
    refundedAmount?: number;
    pendingSellerApplications?: number;
    averageRating?: number;
    totalReviews?: number;
  };
  ordersByStatus?: Distribution;
  listingStatusDistribution?: Distribution;
  popularCategories?: {
    _id?: string;
    name?: string;
    count?: number;
    listingsCount?: number;
    listings?: number;
  }[];
  topSellers?: {
    _id?: string;
    name?: string;
    businessName?: string;
    revenue?: number;
    totalRevenue?: number;
    orders?: number;
    totalOrders?: number;
  }[];
  monthlyTrends?: {
    month: string;
    listings: number;
    orders: number;
    revenue: number;
  }[];
  sellerApplications?: {
    counts?: { pending?: number; approved?: number; rejected?: number };
    approvalRate?: number;
    trends?: {
      month: string;
      submitted: number;
      approved: number;
      rejected: number;
    }[];
  };
};
