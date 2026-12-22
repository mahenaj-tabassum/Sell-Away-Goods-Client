const rawApiUrl = process.env.NEXT_PUBLIC_API_URL;

// A production build must never silently talk to localhost
if (!rawApiUrl && process.env.NODE_ENV === "production") {
  throw new Error(
    "NEXT_PUBLIC_API_URL is not set. Add it to your environment variables.",
  );
}

export const API_URL = (rawApiUrl ?? "http://localhost:5000/api/v1").replace(
  /\/+$/,
  "",
);

export type Meta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type ApiFieldError = { field: string; message: string };
export type ApiResult<T> = { data: T; meta?: Meta; message?: string };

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

/** Builds "?a=1&b=2". Empty / null / [] values are dropped. */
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
