import type { Metadata } from "next";
import EditListingLoader from "@/components/Seller/EditListingLoader";
import PageHeader from "@/components/Shared/PageHeader";

export const metadata: Metadata = { title: "Edit listing" };

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit listing"
        description="Update details or photos. Approved listings return to review after you save."
      />
      <EditListingLoader id={id} />
    </div>
  );
}
