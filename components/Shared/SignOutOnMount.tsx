"use client";

import { useEffect } from "react";
import { clearTokenCache } from "@/lib/api";
import { signOut } from "@/lib/auth-client";

/** Renders nothing. Ends the current session as soon as the page opens. */
export default function SignOutOnMount() {
  useEffect(() => {
    clearTokenCache();
    signOut().catch(() => {});
  }, []);

  return null;
}
