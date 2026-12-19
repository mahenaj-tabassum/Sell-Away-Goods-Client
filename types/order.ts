import type { Listing } from "./listing";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";
export type RefundStatus = "requested" | "processing" | "approved" | "rejected";

export type ShippingAddress = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode?: string;
};

export type RefundRequest = {
  status: RefundStatus;
  reason: string;
  adminNote?: string;
};

export type Order = {
  _id: string;
  buyerId: string;
  sellerId: string;
  listingId: string;
  amount: number;
  currency?: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: ShippingAddress;
  refundRequest?: RefundRequest;
  createdAt: string;
  updatedAt: string;
};

export type OrderTimelineItem = { status: OrderStatus; at: string };

/** Drive every button from this: never re-implement the rules (Guide §5.10) */
export type OrderActions = {
  canCancel: boolean;
  canRequestRefund: boolean;
  canMarkShipped: boolean;
  canMarkDelivered: boolean;
  canReview: boolean;
  canDownloadReceipt: boolean;
  canResolveRefund: boolean;
  refundInProgress: boolean;
};

export type PartyRef = {
  _id: string;
  name: string;
  email?: string;
  profileImage?: string | null;
  businessName?: string;
};

export type Payment = {
  _id: string;
  orderId: string;
  transactionId: string;
  amount: number;
  method?: string;
  status: "pending" | "paid" | "failed" | "refunded";
  createdAt: string;
};

/** Response of GET /orders/:id */
export type OrderDetail = {
  viewerRole: "buyer" | "seller" | "admin";
  order: Order;
  timeline: OrderTimelineItem[];
  buyer: PartyRef;
  seller: PartyRef;
  listing: Pick<Listing, "_id" | "title" | "images" | "price" | "condition">;
  payment: Payment | null;
  actions: OrderActions;
};
