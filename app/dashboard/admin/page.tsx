import type { Metadata } from "next";
import AdminOverview from "@/components/Admin/AdminOverview";
import { getCurrentUser } from "@/lib/server-user";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  return <AdminOverview name={user?.name.split(" ")[0] ?? "there"} />;
}
