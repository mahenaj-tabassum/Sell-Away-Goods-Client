import { API_URL, ApiError, type ApiResult } from "./api-shared";

export async function publicApiFull<T>(
  path: string,
  init: RequestInit = {},
): Promise<ApiResult<T>> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { cache: "no-store", ...init });
  } catch {
    throw new ApiError(
      "We couldn't reach the server. Check your connection and try again.",
      0,
      "NETWORK_ERROR",
    );
  }

  const json = await res.json().catch(() => null);
  if (!res.ok) {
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
