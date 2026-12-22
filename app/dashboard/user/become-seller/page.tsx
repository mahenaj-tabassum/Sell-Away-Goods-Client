import type { Metadata } from "next";
import BecomeSellerArt from "@/components/illustrations/BecomeSellerArt";
import BecomeSellerPanel from "@/components/Seller/BecomeSellerPanel";
import PageHeader from "@/components/Shared/PageHeader";

export const metadata: Metadata = { title: "Become a seller" };

export default function UserBecomeSellerPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        variant="band"
        title="Become a seller"
        description="Tell us about your business and upload an ID document. An admin will review your application."
        art={<BecomeSellerArt />}
      />
      <BecomeSellerPanel />
    </div>
  );
}
