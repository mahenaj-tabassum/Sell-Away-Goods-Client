export const isActivePath = (pathname: string, href: string) => {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
};

export const getDashboardPath = (role?: string | null) =>
  role === "admin"
    ? "/dashboard/admin"
    : role === "seller"
      ? "/dashboard/seller"
      : "/dashboard/user";

/** Only allow same-site relative redirects */
export const safeRedirect = (value?: string | null) =>
  value && value.startsWith("/") && !value.startsWith("//") ? value : null;
