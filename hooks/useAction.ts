"use client";

import { useCallback } from "react";
import { toast } from "react-toastify";
import { ApiError } from "@/lib/api";

export function useAction(onDone: () => void) {
  return useCallback(
    <T>(fn: () => Promise<T>, success: string) =>
      async () => {
        try {
          await fn();
          toast.success(success);
          onDone();
        } catch (e) {
          toast.error(
            e instanceof ApiError ? e.message : "Something went wrong.",
          );
          if (e instanceof ApiError && e.status === 409) onDone(); // state changed under us
          throw e;
        }
      },
    [onDone],
  );
}
