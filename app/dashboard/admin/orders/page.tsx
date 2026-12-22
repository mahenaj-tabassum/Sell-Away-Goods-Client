import type { Metadata } from "next";
import { Suspense } from "react";
import AdminOrders from "@/components/Admin/AdminOrders";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Manage orders" };

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage orders"
        description="Track every order on the platform and resolve refund requests."
      />
      <Suspense fallback={<TableSkeleton cols={8} />}>
        <AdminOrders />
      </Suspense>
    </div>
  );
}
