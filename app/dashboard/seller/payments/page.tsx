import type { Metadata } from "next";
import { Suspense } from "react";
import PaymentsList from "@/components/Payments/PaymentsList";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Payments received" };

export default function SellerPaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments received"
        description="Payments and refunds for the items you sold."
      />
      <Suspense fallback={<TableSkeleton cols={6} />}>
        <PaymentsList mode="seller" />
      </Suspense>
    </div>
  );
}
