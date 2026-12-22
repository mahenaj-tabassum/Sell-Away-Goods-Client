import { NavLinkItem } from "@/types/navigation";

export const SITE = {
  name: "Sell Away Goods",
  assistantName: "Sell Away Goods Assistant",
  description:
    "Buy and sell pre-owned goods with verified sellers, moderated listings and secure payments.",
} as const;

export const ROUTES = {
  home: "/",
  browse: "/browse",
  categories: "/categories",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",
  becomeSeller: "/become-seller",
  unauthorized: "/unauthorized",
  banned: "/banned",
  sellerStatus: "/seller-status",
  terms: "/terms",
  privacy: "/privacy",
  dashboard: "/dashboard",
  dashboardUser: "/dashboard/user",
  dashboardSeller: "/dashboard/seller",
  dashboardAdmin: "/dashboard/admin",
  becomeSellerForm: "/dashboard/user/become-seller",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Browse Listings", href: ROUTES.browse },
  { label: "Categories", href: ROUTES.categories },
  { label: "About Us", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
];

export const HERO_CONTENT = {
  titleStart: "Give Pre-Owned Goods a",
  titleAccent: "Second Life",
  description:
    "Buy and sell second-hand phones, laptops, bikes, books and more with verified sellers, moderated listings and secure payments.",
  primaryCTA: {
    label: "Start Selling",
    href: ROUTES.becomeSeller,
  },
  secondaryCTA: {
    label: "Explore Listings",
    href: ROUTES.browse,
  },
  socialProof: "Joined by 10,000+ happy buyers and sellers",
  backgroundImage: null as string | null,
};

export const HERO_AVATARS = [
  { initials: "AR", color: "#F59E0B" },
  { initials: "SN", color: "#F6F4EC" },
  { initials: "MH", color: "#8FD3B6" },
  { initials: "TK", color: "#F2C48D" },
  { initials: "+", color: "#B9E0CF" },
];

export const CONTACT = {
  email: "support@sellawaygoods.com",
  phone: "+880 1700-000000",
  address: "Chattogram, Bangladesh",
  hours: "Sat – Thu, 10:00 AM – 6:00 PM",
} as const;

export const SOCIALS = [
  { label: "X", href: "https://x.com/" },
  { label: "Facebook", href: "https://facebook.com/" },
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
] as const;
