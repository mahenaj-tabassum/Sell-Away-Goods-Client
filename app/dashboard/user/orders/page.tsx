import type { Metadata } from "next";
import { Suspense } from "react";
import OrdersList from "@/components/Orders/OrdersList";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "My orders" };

export default function UserOrdersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My orders"
        description="Track your purchases, payments and receipts."
      />
      <Suspense fallback={<TableSkeleton cols={6} />}>
        <OrdersList basePath="/dashboard/user/orders" />
      </Suspense>
    </div>
  );
}
