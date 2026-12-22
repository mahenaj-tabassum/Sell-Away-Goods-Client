"use client";

import { useEffect } from "react";

/** Runs `handler` when Escape is pressed. Pass undefined to disable. */
export function useEscapeKey(handler?: () => void) {
  useEffect(() => {
    if (!handler) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handler();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handler]);
}
