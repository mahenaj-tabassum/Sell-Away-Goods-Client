import type { Metadata } from "next";
import { Suspense } from "react";
import SalesTable from "@/components/Seller/SalesTable";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "My sales" };

export default function SellerSalesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My sales"
        description="Paid orders for your listings. Ship them, and the buyer confirms delivery."
      />
      <Suspense fallback={<TableSkeleton cols={7} />}>
        <SalesTable />
      </Suspense>
    </div>
  );
}
