import type { Metadata } from "next";
import { headers } from "next/headers";
import UserOverview from "@/components/Dashboard/UserDashBoard/UserOverview";
import { auth } from "@/lib/auth";

export const metadata: Metadata = { title: "User Dashboard" };

export default async function UserDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  const firstName = session?.user.name.split(" ")[0] ?? "there";

  return <UserOverview name={firstName} />;
}
