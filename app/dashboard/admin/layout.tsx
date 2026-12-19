import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/server-user";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/unauthorized");

  return <>{children}</>;
}
