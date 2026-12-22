"use client";

import { useEffect } from "react";
import { useApiQuery } from "@/hooks/useApiQuery";
import { api } from "@/lib/api";

type MeUser = {
  role?: string;
  sellerStatus?: string | null;
  profileImage?: string | null;
  name?: string;
};

export type Me = MeUser & { id: string };

/**
 * Backend Guide §1.4: the session can be stale (e.g. after seller approval),
 * so role / sellerStatus come from GET /auth/me. Returns null until loaded.
 */
export function useMe(userId?: string): Me | null {
  const q = useApiQuery<Me | null>(
    userId ? `auth-me:${userId}` : null,
    async () => {
      const d = await api<{ user?: MeUser }>("/auth/me", {
        handleErrors: false,
      });
      return d.user ? { ...d.user, id: userId! } : null;
    },
  );

  const { refetch } = q;
  useEffect(() => {
    if (!userId) return;
    const onVisible = () => {
      if (!document.hidden) refetch();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [userId, refetch]);

  // never show the previous user's data after an account switch
  return q.data && q.data.id === userId ? q.data : null;
}
