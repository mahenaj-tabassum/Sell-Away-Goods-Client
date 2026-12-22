import type { Metadata } from "next";
import { Suspense } from "react";
import AdminSellers from "@/components/Admin/AdminSellers";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Manage sellers" };

export default function AdminSellersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage sellers"
        description="Review applications and documents, then approve, reject or suspend sellers."
      />
      <Suspense fallback={<TableSkeleton cols={6} />}>
        <AdminSellers />
      </Suspense>
    </div>
  );
}
