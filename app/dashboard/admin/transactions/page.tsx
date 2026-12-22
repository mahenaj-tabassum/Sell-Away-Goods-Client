import type { Metadata } from "next";
import { Suspense } from "react";
import AdminTransactions from "@/components/Admin/AdminTransactions";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Transactions" };

export default function AdminTransactionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="Every payment on the platform, with revenue and refund totals."
      />
      <Suspense fallback={<TableSkeleton cols={8} />}>
        <AdminTransactions />
      </Suspense>
    </div>
  );
}
