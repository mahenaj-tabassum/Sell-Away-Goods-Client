import type { Metadata } from "next";
import { Suspense } from "react";
import AdminReviews from "@/components/Admin/AdminReviews";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Manage reviews" };

export default function AdminReviewsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage reviews"
        description="Remove abusive or fraudulent reviews. Seller ratings update automatically."
      />
      <Suspense fallback={<TableSkeleton cols={7} />}>
        <AdminReviews />
      </Suspense>
    </div>
  );
}
