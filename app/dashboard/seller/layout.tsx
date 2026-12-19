import { redirect } from "next/navigation";
import SellerStatus from "@/components/Dashboard/SellerStatus";
import { getCurrentUser } from "@/lib/server-user";

export default async function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "admin") redirect("/dashboard/admin");
  if (user.role !== "seller") redirect("/unauthorized");

  // pending / rejected sellers see a status page, never the seller pages
  if (user.sellerStatus !== "approved") {
    return (
      <SellerStatus
        status={user.sellerStatus === "rejected" ? "rejected" : "pending"}
      />
    );
  }

  return <>{children}</>;
}
