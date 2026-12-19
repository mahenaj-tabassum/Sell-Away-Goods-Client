import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthShell from "@/components/Auth/AuthShell";
import { getDashboardPath, safeRedirect } from "@/lib/navigation";
import { getCurrentUser } from "@/lib/server-user";

export const metadata: Metadata = { title: "Login" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect: redirectParam } = await searchParams;
  const target = safeRedirect(redirectParam);

  // already logged in: honour ?redirect= instead of always using the dashboard
  const user = await getCurrentUser();
  if (user) redirect(target ?? getDashboardPath(user.role));

  return <AuthShell mode="login" redirectTo={target} />;
}
