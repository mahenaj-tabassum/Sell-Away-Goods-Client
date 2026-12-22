import { api, apiBlob, apiFull, toQuery } from "@/lib/api";
import type { Meta } from "@/lib/api-shared";
import type { RawOrder } from "@/lib/order-utils";
import type { OrderDetail, ShippingAddress } from "@/types/order";

type CreateOrderResponse = {
  order?: { _id: string };
  _id?: string;
  orderId?: string;
};

/** Sends only the listing id and address. The server derives the amount from the DB. */
export async function createOrder(
  listingId: string,
  shippingAddress: ShippingAddress,
) {
  const data = await api<CreateOrderResponse>("/orders", {
    method: "POST",
    body: JSON.stringify({ listingId, shippingAddress }),
  });
  const id = data.order?._id ?? data._id ?? data.orderId;
  if (!id) throw new Error("The server did not return an order id.");
  return String(id);
}

export type OrdersPage = {
  orders: RawOrder[];
  counts?: Record<string, number>;
  pendingShipments?: number;
  meta?: Meta;
};
type OrderQuery = {
  status?: string;
  paymentStatus?: string;
  page?: number;
  limit?: number;
};

async function list(path: string, params: OrderQuery): Promise<OrdersPage> {
  const r = await apiFull<Omit<OrdersPage, "meta">>(
    `${path}${toQuery(params)}`,
  );
  return { ...r.data, meta: r.meta };
}

export const getMyOrders = (p: OrderQuery) => list("/orders/my", p);
export const getSales = (p: OrderQuery) => list("/orders/sales", p);
export const getOrder = (id: string) =>
  api<OrderDetail>(`/orders/${encodeURIComponent(id)}`);

const patch = (id: string, action: string, body?: object) =>
  api(`/orders/${encodeURIComponent(id)}/${action}`, {
    method: "PATCH",
    body: body ? JSON.stringify(body) : undefined,
  });

export const cancelOrder = (id: string) => patch(id, "cancel", {});
export const markDelivered = (id: string) => patch(id, "deliver");
export const markShipped = (id: string) => patch(id, "ship");
export const requestRefund = (id: string, reason: string) =>
  patch(id, "refund-request", { reason });

export async function downloadReceipt(orderId: string) {
  const blob = await apiBlob(
    `/orders/${encodeURIComponent(orderId)}/receipt?format=pdf`,
  );
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `receipt-${orderId.slice(-6).toUpperCase()}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
