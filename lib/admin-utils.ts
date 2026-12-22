import { asObj, type Ref } from "./order-utils";
import type { Person } from "@/types/admin";

/** First populated object among several possible field names */
export const personOf = (...refs: Ref[]): Person | undefined => {
  for (const r of refs) {
    const o = asObj(r);
    if (o) return o as Person;
  }
  return undefined;
};

/** "all" means: don't send the param */
export const fv = (v: string) => (v === "all" ? undefined : v);

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Pending (3)" labels from a counts object */
export const withCounts = (
  values: string[],
  counts?: Record<string, number>,
  all = "All statuses",
) => [
  { value: "all", label: all },
  ...values.map((v) => ({
    value: v,
    label: counts?.[v] != null ? `${cap(v)} (${counts[v]})` : cap(v),
  })),
];
