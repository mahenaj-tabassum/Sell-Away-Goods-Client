import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants";
import { getCurrentUser } from "@/lib/server-user";

export default async function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect(ROUTES.login);
  if (user.role === "admin") redirect(ROUTES.dashboardAdmin);
  if (user.role !== "seller") redirect(ROUTES.unauthorized);

  // pending / rejected sellers: /seller-status lives OUTSIDE this layout, so no loop
  if (user.sellerStatus !== "approved") redirect(ROUTES.sellerStatus);

  return <>{children}</>;
}
