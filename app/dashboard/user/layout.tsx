import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/server-user";

// Sellers are buyers too, and pending sellers must reach "Become a Seller".
// Only admins are sent to their own dashboard.
export default async function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "admin") redirect("/dashboard/admin");

  return <>{children}</>;
}
