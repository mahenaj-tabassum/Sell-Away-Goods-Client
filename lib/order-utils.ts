import { format } from "date-fns";
import type {
  OrderStatus,
  PaymentStatus,
  RefundRequest,
  ShippingAddress,
} from "@/types/order";

export type Ref =
  | string
  | {
      _id?: string;
      name?: string;
      title?: string;
      images?: string[];
      email?: string;
    }
  | null
  | undefined;

export const asObj = (r: Ref) => (r && typeof r === "object" ? r : undefined);
export const refId = (r: Ref) => (typeof r === "string" ? r : r?._id);

export type RawOrder = {
  _id: string;
  amount?: number;
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  createdAt?: string;
  shippingAddress?: ShippingAddress;
  refundRequest?: Partial<RefundRequest>;
  listing?: Ref;
  listingId?: Ref;
  buyer?: Ref;
  buyerId?: Ref;
  listingTitle?: string;
  listingSnapshot?: { title?: string; image?: string };
  payment?: { transactionId?: string; method?: string } | null;
  transactionId?: string;
  paymentMethod?: string;
};

export type OrderRow = {
  id: string;
  amount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  title: string;
  image?: string;
  listingId?: string;
  buyerName?: string;
  shipping?: ShippingAddress;
  refundStatus?: RefundRequest["status"];
  transactionId?: string;
  method?: string;
};

export function toOrderRow(o: RawOrder): OrderRow {
  const l = asObj(o.listing) ?? asObj(o.listingId);
  const b = asObj(o.buyer) ?? asObj(o.buyerId);
  return {
    id: String(o._id),
    amount: o.amount ?? 0,
    status: o.status ?? "pending",
    paymentStatus: o.paymentStatus ?? "unpaid",
    createdAt: o.createdAt ?? new Date().toISOString(),
    title: o.listingSnapshot?.title ?? o.listingTitle ?? l?.title ?? "Listing",
    image: o.listingSnapshot?.image ?? l?.images?.[0],
    listingId: refId(o.listing) ?? refId(o.listingId),
    buyerName: b?.name ?? o.shippingAddress?.fullName,
    shipping: o.shippingAddress,
    refundStatus: o.refundRequest?.status,
    transactionId: o.payment?.transactionId ?? o.transactionId,
    method: o.payment?.method ?? o.paymentMethod,
  };
}

export const shortId = (id: string) => `#${id.slice(-6).toUpperCase()}`;
export const fmtDate = (iso: string) => format(new Date(iso), "dd MMM yyyy");
export const refundOpen = (s?: string) =>
  s === "requested" || s === "processing";
