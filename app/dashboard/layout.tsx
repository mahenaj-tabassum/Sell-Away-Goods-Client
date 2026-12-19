import { redirect } from "next/navigation";
import DashboardShell from "@/components/Dashboard/DashboardShell";
import { getCurrentUser } from "@/lib/server-user";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { name, email, image, role } = user;

  return (
    <DashboardShell user={{ name, email, image, role }}>
      {children}
    </DashboardShell>
  );
}
