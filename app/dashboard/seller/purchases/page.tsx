import type { Metadata } from "next";
import { Suspense } from "react";
import OrdersList from "@/components/Orders/OrdersList";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "My purchases" };

export default function SellerPurchasesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My purchases"
        description="Items you bought as a buyer."
      />
      <Suspense fallback={<TableSkeleton cols={6} />}>
        <OrdersList basePath="/dashboard/seller/purchases" />
      </Suspense>
    </div>
  );
}
