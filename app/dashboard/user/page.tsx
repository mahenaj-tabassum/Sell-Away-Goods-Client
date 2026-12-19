import type { Metadata } from "next";
import UserOverview from "@/components/Dashboard/UserDashBoard/UserOverview";
import { getCurrentUser } from "@/lib/server-user";

export const metadata: Metadata = { title: "User Dashboard" };

export default async function UserDashboardPage() {
  const user = await getCurrentUser();
  const firstName = user?.name.split(" ")[0] ?? "there";

  return <UserOverview name={firstName} />;
}
