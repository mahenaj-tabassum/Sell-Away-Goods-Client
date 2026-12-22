"use client";

import { useCallback, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Value = string | number | string[] | null | undefined;

export function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  /** Merge changes into the URL. Empty values are removed. Page resets to 1. */
  const update = useCallback(
    (changes: Record<string, Value>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(changes)) {
        const str = Array.isArray(value)
          ? value.join(",")
          : value == null
            ? ""
            : String(value);
        if (str === "") next.delete(key);
        else next.set(key, str);
      }
      if (!("page" in changes)) next.delete("page");
      const qs = next.toString();
      startTransition(() => {
        router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [router, pathname, searchParams],
  );

  const clear = useCallback(
    (keys: string[]) => update(Object.fromEntries(keys.map((k) => [k, null]))),
    [update],
  );

  return { searchParams, pathname, update, clear, isPending };
}
