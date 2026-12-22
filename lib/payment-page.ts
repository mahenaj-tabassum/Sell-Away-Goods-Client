import { redirect } from "next/navigation";
import { serverApi } from "@/lib/server-api";
import { getCurrentUser } from "@/lib/server-user";
import type { OrderDetail } from "@/types/order";

type Params = Record<string, string | string[] | undefined>;
const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

/** Requires login (returning here after), reads ?orderId=, and loads the order. */
export async function loadPaymentContext(path: string, sp: Params) {
  const orderId = first(sp.orderId);
  const user = await getCurrentUser();
  if (!user) {
    const back = `${path}?${new URLSearchParams(Object.entries(sp).flatMap(([k, v]) => (typeof v === "string" ? [[k, v]] : []))).toString()}`;
    redirect(`/login?redirect=${encodeURIComponent(back)}`);
  }
  const detail = orderId
    ? await serverApi<OrderDetail>(`/orders/${encodeURIComponent(orderId)}`)
    : null;
  return {
    user,
    orderId,
    detail,
    transactionId: first(sp.transactionId),
    reason: first(sp.reason),
  };
}

/** Still waiting for payment, so a retry makes sense */
export const isPayable = (d: OrderDetail | null) =>
  !!d &&
  d.order.status === "pending" &&
  ["unpaid", "failed"].includes(d.order.paymentStatus);
