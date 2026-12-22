import {
  Boxes,
  CreditCard,
  LayoutDashboard,
  Heart,
  PackagePlus,
  Receipt,
  ShoppingBag,
  Star,
  Store,
  Tags,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type MenuLink = { label: string; href: string; icon: LucideIcon };

/** Navbar profile dropdown (Logout is added by the component). */
export function getAccountMenu(role?: string | null): MenuLink[] {
  if (role === "admin") {
    return [
      { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
    ];
  }
  if (role === "seller") {
    return [
      { label: "Dashboard", href: "/dashboard/seller", icon: LayoutDashboard },
      { label: "My Listings", href: "/dashboard/seller/listings", icon: Boxes },
      {
        label: "My Orders",
        href: "/dashboard/seller/purchases",
        icon: ShoppingBag,
      },
      {
        label: "Profile Settings",
        href: "/dashboard/seller/profile",
        icon: UserRound,
      },
    ];
  }
  return [
    { label: "Dashboard", href: "/dashboard/user", icon: LayoutDashboard },
    { label: "My Orders", href: "/dashboard/user/orders", icon: ShoppingBag },
    {
      label: "Profile Settings",
      href: "/dashboard/user/profile",
      icon: UserRound,
    },
  ];
}

/** Dashboard sidebar links per role. */
export function getSidebarNav(role?: string | null): MenuLink[] {
  if (role === "admin") {
    return [
      { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
      { label: "Users", href: "/dashboard/admin/users", icon: Users },
      { label: "Sellers", href: "/dashboard/admin/sellers", icon: Store },
      { label: "Listings", href: "/dashboard/admin/listings", icon: Boxes },
      { label: "Categories", href: "/dashboard/admin/categories", icon: Tags },
      { label: "Orders", href: "/dashboard/admin/orders", icon: ShoppingBag },
      {
        label: "Transactions",
        href: "/dashboard/admin/transactions",
        icon: CreditCard,
      },
      { label: "Reviews", href: "/dashboard/admin/reviews", icon: Star },
    ];
  }
  if (role === "seller") {
    return [
      { label: "Overview", href: "/dashboard/seller", icon: LayoutDashboard },
      { label: "My Listings", href: "/dashboard/seller/listings", icon: Boxes },
      {
        label: "Create Listing",
        href: "/dashboard/seller/listings/create",
        icon: PackagePlus,
      },
      { label: "My Sales", href: "/dashboard/seller/sales", icon: Receipt },
      {
        label: "Payments",
        href: "/dashboard/seller/payments",
        icon: Wallet,
      },
      {
        label: "My Purchases",
        href: "/dashboard/seller/purchases",
        icon: ShoppingBag,
      },
      { label: "My Reviews", href: "/dashboard/seller/reviews", icon: Star },
      { label: "Wishlist", href: "/dashboard/seller/wishlist", icon: Heart },
      { label: "Profile", href: "/dashboard/seller/profile", icon: UserRound },
    ];
  }
  return [
    { label: "Overview", href: "/dashboard/user", icon: LayoutDashboard },
    { label: "My Orders", href: "/dashboard/user/orders", icon: ShoppingBag },
    { label: "Payments", href: "/dashboard/user/payments", icon: Wallet },
    { label: "My Reviews", href: "/dashboard/user/reviews", icon: Star },
    { label: "Wishlist", href: "/dashboard/user/wishlist", icon: Heart },
    {
      label: "Become a Seller",
      href: "/dashboard/user/become-seller",
      icon: Store,
    },
    { label: "Profile", href: "/dashboard/user/profile", icon: UserRound },
  ];
}
