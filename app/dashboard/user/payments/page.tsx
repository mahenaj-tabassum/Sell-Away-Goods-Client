import type { Metadata } from "next";
import { Suspense } from "react";
import PaymentsList from "@/components/Payments/PaymentsList";
import PageHeader from "@/components/Shared/PageHeader";
import { TableSkeleton } from "@/components/Shared/Skeletons";

export const metadata: Metadata = { title: "Payment history" };

export default function UserPaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment history"
        description="Every payment and refund on your account."
      />
      <Suspense fallback={<TableSkeleton cols={6} />}>
        <PaymentsList mode="buyer" orderBasePath="/dashboard/user/orders" />
      </Suspense>
    </div>
  );
}
