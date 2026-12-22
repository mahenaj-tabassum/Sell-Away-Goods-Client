import type { Metadata } from "next";
import OrderDetailView from "@/components/Orders/OrderDetailView";

export const metadata: Metadata = { title: "Purchase details" };

export default async function SellerPurchaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <OrderDetailView
      orderId={id}
      backHref="/dashboard/seller/purchases"
      backLabel="Back to my purchases"
    />
  );
}
