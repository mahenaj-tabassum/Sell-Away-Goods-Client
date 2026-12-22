import type { Metadata } from "next";
import ProfileForm from "@/components/Profile/ProfileForm";
import PageHeader from "@/components/Shared/PageHeader";

export const metadata: Metadata = { title: "Seller profile" };

export default function SellerProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Seller profile"
        description="Your business details are shown to buyers on your listings."
      />
      <ProfileForm isSeller />
    </div>
  );
}
