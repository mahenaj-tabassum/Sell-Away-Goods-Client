import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

/** GET from a Server Component. Returns `data`, or null on any failure. */
export async function serverApi<T>(path: string): Promise<T | null> {
  try {
    const { token } = await auth.api.getToken({ headers: await headers() });
    const res = await fetch(`${API_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return ((await res.json())?.data ?? null) as T | null;
  } catch {
    return null;
  }
}
