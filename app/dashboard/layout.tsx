import { headers } from "next/headers";
import { redirect } from "next/navigation";
import DashboardShell from "@/components/Dashboard/DashboardShell";
import { auth } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const { name, email, image, role } = session.user;

  return (
    <DashboardShell user={{ name, email, image, role }}>
      {children}
    </DashboardShell>
  );
}
