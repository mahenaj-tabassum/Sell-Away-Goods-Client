import type { Metadata } from "next";
import OrderDetailView from "@/components/Orders/OrderDetailView";

export const metadata: Metadata = { title: "Order details" };

export default async function UserOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <OrderDetailView
      orderId={id}
      backHref="/dashboard/user/orders"
      backLabel="Back to my orders"
    />
  );
}
