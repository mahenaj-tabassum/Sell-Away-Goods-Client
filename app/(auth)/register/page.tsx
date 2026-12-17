import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AuthShell from "@/components/Auth/AuthShell";
import { auth } from "@/lib/auth";
import { getDashboardPath } from "@/lib/navigation";

export const metadata: Metadata = { title: "Create account" };

export default async function RegisterPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect(getDashboardPath(session.user.role));

  return <AuthShell mode="register" />;
}
