import { authClient } from "./auth-client";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { data } = await authClient.token();

  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(data?.token ? { Authorization: `Bearer ${data.token}` } : {}),
      ...init.headers,
    },
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(json?.message ?? "Something went wrong", res.status);
  }
  return (json?.data ?? json) as T;
}
