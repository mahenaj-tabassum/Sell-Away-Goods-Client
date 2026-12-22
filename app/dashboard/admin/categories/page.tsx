import type { Metadata } from "next";
import { Suspense } from "react";
import AdminCategories from "@/components/Admin/AdminCategories";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Manage categories" };

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage categories"
        description="Create, edit, hide or delete the categories listings belong to."
      />
      <Suspense fallback={<TableSkeleton cols={6} />}>
        <AdminCategories />
      </Suspense>
    </div>
  );
}
