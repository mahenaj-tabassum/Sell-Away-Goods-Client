export const isActivePath = (pathname: string, href: string) => {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
};
