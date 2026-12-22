import { api } from "@/lib/api";

export type MyApplication = {
  status: "none" | "pending" | "approved" | "rejected";
  canApply: boolean;
  isApprovedSeller: boolean;
  application?: {
    businessName?: string;
    createdAt?: string;
    // the reason field name isn't in the guide: check the real response
    rejectionReason?: string;
    reason?: string;
    adminNote?: string;
  } | null;
};

export const getMyApplication = () =>
  api<MyApplication>("/seller-applications/my");

export const submitApplication = (body: {
  businessName: string;
  businessDescription: string;
  nidOrDocument: string;
}) =>
  api("/seller-applications", { method: "POST", body: JSON.stringify(body) });
