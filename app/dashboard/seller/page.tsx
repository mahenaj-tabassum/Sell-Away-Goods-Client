import type { Metadata } from "next";
import SellerOverview from "@/components/Seller/SellerOverview";
import { getCurrentUser } from "@/lib/server-user";

export const metadata: Metadata = { title: "Seller Dashboard" };

export default async function SellerDashboardPage() {
  const user = await getCurrentUser();
  return <SellerOverview name={user?.name.split(" ")[0] ?? "there"} />;
}
