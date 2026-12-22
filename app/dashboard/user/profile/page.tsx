import type { Metadata } from "next";
import ProfileForm from "@/components/Profile/ProfileForm";
import PageHeader from "@/components/Shared/PageHeader";

export const metadata: Metadata = { title: "Profile" };

export default function UserProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Update your photo, name, phone and address."
      />
      <ProfileForm />
    </div>
  );
}
