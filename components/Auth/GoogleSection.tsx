"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { signIn } from "@/lib/auth-client";
import { ROUTES } from "@/lib/constants";
import { fadeUp } from "@/lib/motion";

// Set NEXT_PUBLIC_GOOGLE_ENABLED=true only when GOOGLE_CLIENT_ID/SECRET are configured.
const GOOGLE_ENABLED = process.env.NEXT_PUBLIC_GOOGLE_ENABLED === "true";

export default function GoogleSection({
  redirectTo,
}: {
  redirectTo?: string | null;
}) {
  const [loading, setLoading] = useState(false);

  // Google login is optional: hide the button (and the "or" divider) when it is off
  if (!GOOGLE_ENABLED) return null;

  const onClick = async () => {
    setLoading(true);
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: redirectTo ?? ROUTES.dashboard,
    });
    if (error) {
      toast.error(error.message ?? "Google sign-in failed");
      setLoading(false);
    }
  };

  return (
    <motion.div variants={fadeUp} className="space-y-6">
      <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>
      <Button
        type="button"
        variant="outline"
        disabled={loading}
        onClick={onClick}
        className="h-12 w-full cursor-pointer rounded-xl border-primary bg-transparent text-base font-semibold text-primary hover:bg-primary/10 hover:text-primary"
      >
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.5 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.4 14.4a7.2 7.2 0 0 1 0-4.8V6.5H1.4a12 12 0 0 0 0 10.9l4-3z"
          />
          <path
            fill="#EA4335"
            d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.5l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"
          />
        </svg>
        Continue with Google
      </Button>
    </motion.div>
  );
}
