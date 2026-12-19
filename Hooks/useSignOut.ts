"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { clearTokenCache } from "@/lib/api";
import { signOut } from "@/lib/auth-client";

export function useSignOut() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    setLoading(true);
    const { error } = await signOut();
    if (error) {
      toast.error(error.message ?? "Could not log out. Please try again.");
      setLoading(false);
      return;
    }
    clearTokenCache();
    toast.success("You have been logged out");
    router.replace("/");
    router.refresh();
  };

  return { logout, loading };
}
