export const isActivePath = (pathname: string, href: string) => {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
};

export const getDashboardPath = (role?: string | null) =>
  role === "admin"
    ? "/dashboard/admin"
    : role === "seller"
      ? "/dashboard/seller"
      : "/dashboard/user";

/** Only same-site relative paths. Blocks "//host", "/\host" and auth-page loops. */
export const safeRedirect = (value?: string | null) => {
  if (!value || !value.startsWith("/")) return null;
  if (value.startsWith("//") || value.includes("\\")) return null;
  if (/^\/(login|register)(\/|\?|$)/.test(value)) return null;
  return value;
};

/** Where a buyer's order lives. Admins use the admin orders list. */
export const getOrderPath = (role?: string | null, id?: string) => {
  if (role === "admin") return "/dashboard/admin/orders";
  return id ? `/dashboard/user/orders/${id}` : "/dashboard/user/orders";
};
