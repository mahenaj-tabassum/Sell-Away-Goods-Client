import type { Metadata } from "next";
import ListingForm from "@/components/Seller/ListingForm";
import PageHeader from "@/components/Shared/PageHeader";

export const metadata: Metadata = { title: "Create listing" };

export default function CreateListingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Create listing"
        description="Add clear photos and an honest description. An admin reviews every listing before it goes live."
      />
      <ListingForm mode="create" />
    </div>
  );
}
