import type { Metadata } from "next";
import OrderDetailView from "@/components/Orders/OrderDetailView";

export const metadata: Metadata = { title: "Sale details" };

export default async function SellerSaleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <OrderDetailView
      orderId={id}
      backHref="/dashboard/seller/sales"
      backLabel="Back to my sales"
    />
  );
}
