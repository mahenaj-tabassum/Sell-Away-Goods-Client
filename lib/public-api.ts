import { API_URL, ApiError, type ApiResult } from "./api-shared";

export async function publicApiFull<T>(
  path: string,
  init: RequestInit = {},
): Promise<ApiResult<T>> {
  let res: Response;

  try {
    // Respect explicitly provided Next.js caching options.
    // Otherwise, default to no-store.
    const options: RequestInit =
      init.next || init.cache ? init : { cache: "no-store", ...init };

    res = await fetch(`${API_URL}${path}`, options);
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
