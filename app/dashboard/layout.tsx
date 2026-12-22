import { redirect } from "next/navigation";
import DashboardShell from "@/components/Dashboard/DashboardShell";
import WishlistProvider from "@/components/Shared/WishlistProvider";
import { getCurrentUser } from "@/lib/server-user";
import AssistantButton from "@/components/AI/AssistantButton";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { name, email, image, role } = user;

  return (
    <WishlistProvider>
      <DashboardShell user={{ name, email, image, role }}>
        {children}
      </DashboardShell>
      {role !== "admin" && <AssistantButton />}
    </WishlistProvider>
  );
}
