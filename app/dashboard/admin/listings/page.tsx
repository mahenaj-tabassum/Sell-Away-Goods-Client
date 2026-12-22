import type { Metadata } from "next";
import { Suspense } from "react";
import AdminListings from "@/components/Admin/AdminListings";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Manage listings" };

export default function AdminListingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage listings"
        description="Approve or reject new listings, feature the best ones and remove anything inappropriate."
      />
      <Suspense fallback={<TableSkeleton cols={7} />}>
        <AdminListings />
      </Suspense>
    </div>
  );
}
