import type { Metadata } from "next";
import { Suspense } from "react";
import MyReviews from "@/components/Reviews/MyReviews";
import ReviewsSkeleton from "@/components/Reviews/ReviewsSkeleton";
import PageHeader from "@/components/Shared/PageHeader";

export const metadata: Metadata = { title: "My reviews" };

export default function SellerReviewsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My reviews"
        description="Reviews you wrote as a buyer. You can review each delivered purchase once."
      />
      <Suspense fallback={<ReviewsSkeleton />}>
        <MyReviews />
      </Suspense>
    </div>
  );
}
