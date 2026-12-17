import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDashboardPath } from "@/lib/navigation";

export default async function DashboardIndex() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  redirect(getDashboardPath(session.user.role));
}
