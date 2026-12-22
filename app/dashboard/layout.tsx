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

  const { name, email, image, role, sellerStatus } = user;

  // Pending/rejected sellers use buyer navigation.
  const menuRole =
    role === "seller" && sellerStatus !== "approved" ? "user" : role;

  return (
    <WishlistProvider>
      <DashboardShell user={{ name, email, image, role: menuRole }}>
        {children}
      </DashboardShell>

      {role !== "admin" && <AssistantButton />}
    </WishlistProvider>
  );
}
