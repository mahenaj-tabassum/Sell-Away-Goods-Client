import { authClient } from "./auth-client";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

export type Meta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type ApiFieldError = { field: string; message: string };

export class ApiError extends Error {
  status: number;
  code?: string;
  errors?: ApiFieldError[];
  constructor(
    message: string,
    status: number,
    code?: string,
    errors?: ApiFieldError[],
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.errors = errors;
  }
}

type Init = RequestInit & {
  /** attach the Bearer token (default true) */
  auth?: boolean;
  /** run the global redirects for 401/403 codes (default true) */
  handleErrors?: boolean;
};
export type ApiResult<T> = { data: T; meta?: Meta; message?: string };

/* ---------- token cache (JWT lives ~15 min) ---------- */
let cached: { token: string; exp: number } | null = null;

const readExp = (token: string) => {
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(part)).exp * 1000;
  } catch {
    return Date.now() + 60_000;
  }
};

async function getToken(force = false) {
  if (!force && cached && cached.exp - Date.now() > 30_000) return cached.token;
  const { data } = await authClient.token();
  if (!data?.token) {
    cached = null;
    return null;
  }
  cached = { token: data.token, exp: readExp(data.token) };
  return cached.token;
}

/** Call on login and logout so one user never reuses another user's token. */
export const clearTokenCache = () => {
  cached = null;
};

/** Builds "?a=1&b=2". Empty / null / [] values are dropped (some endpoints 400 on them). */
export function toQuery(params: Record<string, unknown>) {
  const q = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value)) {
      if (value.length) q.set(key, value.join(","));
      continue;
    }
    q.set(key, String(value));
  }
  const s = q.toString();
  return s ? `?${s}` : "";
}

/* ---------- global error handler (Backend Guide §1.5) ---------- */
const AUTH_CODES = new Set([
  "NO_TOKEN",
  "INVALID_TOKEN",
  "USER_NOT_FOUND",
  "TOKEN_EXPIRED", // only reaches here after the single retry failed
]);

function handleGlobalError(code?: string) {
  if (typeof window === "undefined" || !code) return;
  const { pathname, search } = window.location;
  const go = (path: string) => {
    if (pathname !== path) window.location.assign(path);
  };

  if (code === "ACCOUNT_BANNED") {
    clearTokenCache();
    authClient.signOut().finally(() => go("/banned"));
  } else if (AUTH_CODES.has(code)) {
    if (pathname === "/login" || pathname === "/register") return;
    clearTokenCache();
    authClient
      .signOut()
      .finally(() =>
        window.location.assign(
          `/login?redirect=${encodeURIComponent(pathname + search)}`,
        ),
      );
  } else if (code === "FORBIDDEN_ROLE" || code === "FORBIDDEN_NOT_OWNER") {
    go("/unauthorized");
  } else if (code === "SELLER_NOT_APPROVED") {
    go("/seller-status");
  }
}

/* ---------- core request ---------- */
export async function apiFull<T>(
  path: string,
  init: Init = {},
  canRetry = true,
): Promise<ApiResult<T>> {
  const { auth = true, handleErrors = true, ...rest } = init;
  const token = auth ? await getToken() : null;

  const headers = new Headers(rest.headers);
  // FormData must set its own multipart boundary
  if (
    rest.body &&
    !(rest.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { ...rest, headers });
  } catch {
    throw new ApiError(
      "We couldn't reach the server. Check your connection and try again.",
      0,
      "NETWORK_ERROR",
    );
  }

  const json = await res.json().catch(() => null);

  if (!res.ok) {
    // expired token: fetch a fresh one and retry exactly once
    if (
      res.status === 401 &&
      json?.code === "TOKEN_EXPIRED" &&
      canRetry &&
      auth
    ) {
      await getToken(true);
      return apiFull<T>(path, init, false);
    }
    if (handleErrors) handleGlobalError(json?.code);
    throw new ApiError(
      json?.message ?? "Something went wrong",
      res.status,
      json?.code,
      json?.errors,
    );
  }

  return {
    data: (json?.data ?? json) as T,
    meta: json?.meta,
    message: json?.message,
  };
}

/** Returns only `data`. Use apiFull when you need `meta` (pagination). */
export async function api<T>(path: string, init: Init = {}): Promise<T> {
  return (await apiFull<T>(path, init)).data;
}

/* ---------- uploads (multipart, field name "file") ---------- */
export type UploadedImage = {
  url: string;
  thumbUrl: string;
  width: number;
  height: number;
  size: number;
};
export type UploadedDocument = {
  id: string;
  url: string;
  mimeType: string;
  size: number;
};

type UploadPath =
  | "/uploads/listing-image"
  | "/uploads/profile-image"
  | "/uploads/register-image"
  | "/uploads/document";

export async function uploadFile(path: UploadPath, file: File) {
  const body = new FormData();
  body.append("file", file);
  return api<{ image?: UploadedImage; document?: UploadedDocument }>(path, {
    method: "POST",
    body,
    auth: path !== "/uploads/register-image", // no login yet at registration
  });
}
