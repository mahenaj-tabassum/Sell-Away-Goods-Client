import type { Metadata } from "next";
import { Suspense } from "react";
import AdminUsersTable from "@/components/Admin/AdminUsersTable";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Manage users" };

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage users"
        description="Search accounts, see their orders, ban or unban, and promote users to sellers."
      />
      <Suspense fallback={<TableSkeleton cols={5} />}>
        <AdminUsersTable />
      </Suspense>
    </div>
  );
}
