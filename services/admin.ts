import { api, apiBlob, apiFull, toQuery } from "@/lib/api";
import type { Meta } from "@/lib/api-shared";
import type { RawOrder } from "@/lib/order-utils";
import type {
  AdminAnalytics,
  AdminListing,
  AdminUser,
  RawApplication,
  RawPayment,
  RawReview,
} from "@/types/admin";
import type { Category } from "@/types/category";
import type { SellerAnalytics } from "./seller-listings";

type Params = Record<string, unknown>;

async function list<T>(path: string, params: Params) {
  const r = await apiFull<T>(`${path}${toQuery(params)}`);
  return { ...r.data, meta: r.meta } as T & { meta?: Meta };
}

/** Returns the full result so callers can read the server `message` (e.g. 202 "processing") */
const send = (
  path: string,
  method: "POST" | "PATCH" | "DELETE",
  body?: object,
) =>
  apiFull<unknown>(path, {
    method,
    body: body ? JSON.stringify(body) : undefined,
  });

/* ---------- listings ---------- */
export const getAdminListings = (p: Params) =>
  list<{ listings: AdminListing[]; counts?: Record<string, number> }>(
    "/listings/admin",
    p,
  );

export async function getAdminListing(id: string) {
  const d = await api<{ listing?: AdminListing } & Partial<AdminListing>>(
    `/listings/admin/${encodeURIComponent(id)}`,
  );
  return (d.listing ?? d) as AdminListing;
}
export const approveListing = (id: string) =>
  send(`/listings/${id}/approve`, "PATCH");
export const rejectListing = (id: string, reason: string) =>
  send(`/listings/${id}/reject`, "PATCH", { reason });
export const featureListing = (id: string) =>
  send(`/listings/${id}/feature`, "PATCH");
export const unfeatureListing = (id: string) =>
  send(`/listings/${id}/unfeature`, "PATCH");
export const removeListing = (id: string, reason: string) =>
  send(`/listings/${id}/remove`, "PATCH", { reason });

/* ---------- users ---------- */
export const getAdminUsers = (p: Params) =>
  list<{ users: AdminUser[] }>("/users", p);
export const getAdminUser = (id: string) =>
  api<{
    user: AdminUser;
    orders?: RawOrder[];
    ordersCount?: number;
    latestApplication?: RawApplication | null;
  }>(`/users/${encodeURIComponent(id)}`);
export const banUser = (id: string) => send(`/users/${id}/ban`, "PATCH");
export const unbanUser = (id: string) => send(`/users/${id}/unban`, "PATCH");
export const promoteUser = (
  id: string,
  body: { businessName?: string; businessDescription?: string },
) => send(`/users/${id}/promote-to-seller`, "PATCH", body);
export const getAdminSellerAnalytics = (id: string) =>
  api<SellerAnalytics & { seller?: AdminUser }>(
    `/analytics/admin/sellers/${encodeURIComponent(id)}`,
  );

/* ---------- seller applications ---------- */
export const getApplications = (p: Params) =>
  list<{ applications: RawApplication[]; counts?: Record<string, number> }>(
    "/seller-applications",
    p,
  );

export async function getApplication(id: string) {
  const d = await api<
    {
      application?: RawApplication;
      previousApplications?: RawApplication[];
    } & Partial<RawApplication>
  >(`/seller-applications/${encodeURIComponent(id)}`);
  return {
    application: (d.application ?? d) as RawApplication,
    previous: d.previousApplications ?? [],
  };
}
export const approveApplication = (id: string) =>
  send(`/seller-applications/${id}/approve`, "PATCH");
export const rejectApplication = (id: string, reason: string) =>
  send(`/seller-applications/${id}/reject`, "PATCH", { reason });
export const deleteApplication = (id: string) =>
  send(`/seller-applications/${id}`, "DELETE");

/** Documents are private: fetch with the Bearer header and show through a Blob URL */
export function fetchDocument(ref: string) {
  const id = ref.split("?")[0].split("/").filter(Boolean).pop() ?? ref;
  return apiBlob(`/uploads/documents/${encodeURIComponent(id)}`);
}

/* ---------- categories ---------- */
export const getAdminCategories = (p: Params) =>
  list<{ categories: Category[] }>("/categories/admin", p);
type CategoryBody = {
  name?: string;
  description?: string;
  image?: string;
  isActive?: boolean;
};
export const createCategory = (b: CategoryBody) =>
  send("/categories", "POST", b);
export const updateCategory = (id: string, b: CategoryBody) =>
  send(`/categories/${id}`, "PATCH", b);
export const activateCategory = (id: string) =>
  send(`/categories/${id}/activate`, "PATCH");
export const deactivateCategory = (id: string) =>
  send(`/categories/${id}/deactivate`, "PATCH");
export const deleteCategory = (id: string) =>
  send(`/categories/${id}`, "DELETE");

/* ---------- orders, payments, reviews ---------- */
export const getAdminOrders = (p: Params) =>
  list<{
    orders: RawOrder[];
    counts?: Record<string, number>;
    pendingRefundRequests?: number;
  }>("/orders/admin", p);
export const approveRefund = (id: string, adminNote?: string) =>
  send(`/orders/${id}/refund/approve`, "PATCH", { adminNote });
export const rejectRefund = (id: string, adminNote: string) =>
  send(`/orders/${id}/refund/reject`, "PATCH", { adminNote });

export const getAdminPayments = (p: Params) =>
  list<{
    payments: RawPayment[];
    summary?: {
      revenue?: number;
      refundedAmount?: number;
      byStatus?: Record<string, { total: number; count: number }>;
    };
  }>("/payments/admin", p);

export const getAdminReviews = (p: Params) =>
  list<{
    reviews: RawReview[];
    summary?: { averageRating?: number; totalReviews?: number };
  }>("/reviews/admin", p);
export const deleteReview = (id: string) => send(`/reviews/${id}`, "DELETE");

/* ---------- analytics ---------- */
export const getAdminAnalytics = (months: number) =>
  api<AdminAnalytics>(`/analytics/admin?months=${months}`);
