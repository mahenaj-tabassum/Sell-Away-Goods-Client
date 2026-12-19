import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/server-user";
import { getDashboardPath } from "@/lib/navigation";

export default async function DashboardIndex() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  redirect(getDashboardPath(user.role));
}
