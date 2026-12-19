import type { Metadata } from "next";
import PagePlaceholder from "@/components/Shared/PagePlaceholder";

export const metadata: Metadata = { title: "Payment Failed" };

export default function PaymentFailedPage() {
  return <PagePlaceholder title="Payment Failed" />;
}
