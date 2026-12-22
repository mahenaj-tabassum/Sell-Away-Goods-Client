"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AutoRefresh({
  intervalMs = 3000,
  max = 6,
}: {
  intervalMs?: number;
  max?: number;
}) {
  const router = useRouter();

  useEffect(() => {
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      router.refresh();
      if (n >= max) clearInterval(t);
    }, intervalMs);
    return () => clearInterval(t);
  }, [router, intervalMs, max]);

  return null;
}
