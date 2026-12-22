import { api, apiFull, toQuery } from "@/lib/api";
import type { Meta } from "@/lib/api-shared";
import type { RawPayment } from "@/types/admin";

type InitResponse = {
  checkoutUrl: string;
  transactionId?: string;
  expiresAt?: string;
};

export async function initializePayment(orderId: string) {
  const data = await api<InitResponse>("/payments/initialize", {
    method: "POST",
    body: JSON.stringify({ orderId }),
  });
  // only ever redirect to an https gateway URL
  if (!data.checkoutUrl || !/^https:\/\//.test(data.checkoutUrl)) {
    throw new Error("The payment gateway returned an invalid link.");
  }
  return data;
}

/* ---------- payment history (user / seller dashboards) ---------- */

/** Guide: summary{ paid, refunded:{ total, count } }. Both shapes are handled. */
export type SummaryPart = number | { total?: number; count?: number };
export type PaymentSummary = { paid?: SummaryPart; refunded?: SummaryPart };

export type PaymentsPage = {
  payments: RawPayment[];
  summary?: PaymentSummary;
  meta?: Meta;
};
type PaymentQuery = { status?: string; page?: number; limit?: number };

async function list(path: string, params: PaymentQuery): Promise<PaymentsPage> {
  const r = await apiFull<Omit<PaymentsPage, "meta">>(
    `${path}${toQuery(params)}`,
  );
  return { ...r.data, meta: r.meta };
}

/** Buyer: GET /payments/my */
export const getMyPayments = (p: PaymentQuery) => list("/payments/my", p);

/** Approved seller: GET /payments/sales (paid / refunded only) */
export const getSalesPayments = (p: PaymentQuery) => list("/payments/sales", p);
