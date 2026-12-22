export type Distribution =
  | Record<string, number>
  | { status?: string; _id?: string; count?: number }[];

export function toDistribution(
  d?: Distribution,
): { status: string; count: number }[] {
  if (!d) return [];
  const rows = Array.isArray(d)
    ? d.map((x) => ({
        status: x.status ?? x._id ?? "unknown",
        count: x.count ?? 0,
      }))
    : Object.entries(d).map(([status, count]) => ({
        status,
        count: Number(count) || 0,
      }));
  return rows.filter((r) => r.count > 0);
}
