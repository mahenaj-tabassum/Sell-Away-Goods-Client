import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export type Role = "user" | "seller" | "admin";
export type SellerStatus = "pending" | "approved" | "rejected" | null;

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  sellerStatus: SellerStatus;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

/**
 * Source of truth for role / sellerStatus = GET /auth/me (Backend Guide §1.4).
 * The session can be stale after an admin approves a seller.
 * It never returns null while a session exists, so login and dashboard can't redirect-loop.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const h = await headers();
  const session = await auth.api.getSession({ headers: h });
  if (!session) return null;

  const s = session.user as typeof session.user & {
    role?: string;
    sellerStatus?: string | null;
  };

  const fallback: CurrentUser = {
    id: s.id,
    name: s.name,
    email: s.email,
    image: s.image,
    role: (s.role as Role) ?? "user",
    sellerStatus: (s.sellerStatus as SellerStatus) ?? null,
  };

  try {
    const { token } = await auth.api.getToken({ headers: h });
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return fallback;

    const me = (await res.json())?.data?.user;
    if (!me) return fallback;

    return {
      ...fallback,
      name: me.name ?? fallback.name,
      image: me.profileImage ?? fallback.image,
      role: me.role ?? fallback.role,
      sellerStatus: me.sellerStatus ?? null,
    };
  } catch {
    return fallback;
  }
});
