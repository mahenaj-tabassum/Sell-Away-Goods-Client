"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/api-shared";

type State<T> = { data?: T; error?: string; status?: number; loading: boolean };

/** `key` decides when to refetch. Pass null to skip. Old data stays visible while refetching. */
export function useApiQuery<T>(key: string | null, fetcher: () => Promise<T>) {
  const [state, setState] = useState<State<T>>({ loading: key !== null });
  const [tick, setTick] = useState(0);
  const fetchRef = useRef(fetcher);

  useEffect(() => {
    fetchRef.current = fetcher;
  });

  useEffect(() => {
    if (key === null) return;
    let off = false;
    setState((s) => ({
      ...s,
      loading: true,
      error: undefined,
      status: undefined,
    }));
    fetchRef
      .current()
      .then((data) => !off && setState({ data, loading: false }))
      .catch((e) => {
        if (off) return;
        setState((s) => ({
          ...s,
          loading: false,
          status: e instanceof ApiError ? e.status : undefined,
          error:
            e instanceof ApiError
              ? e.message
              : "We couldn't reach the server. Check your connection and try again.",
        }));
      });
    return () => {
      off = true;
    };
  }, [key, tick]);

  const refetch = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, refetch };
}
