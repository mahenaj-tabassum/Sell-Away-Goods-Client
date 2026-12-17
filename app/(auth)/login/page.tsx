import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AuthShell from "@/components/Auth/AuthShell";
import { auth } from "@/lib/auth";
import { getDashboardPath, safeRedirect } from "@/lib/navigation";

export const metadata: Metadata = { title: "Login" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect: redirectParam } = await searchParams;
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect(getDashboardPath(session.user.role));

  return <AuthShell mode="login" redirectTo={safeRedirect(redirectParam)} />;
}
