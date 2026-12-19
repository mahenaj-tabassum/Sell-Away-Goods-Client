"use client";

import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import NavbarAuth from "./NavbarAuth";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const scrolled = useScrolled();

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border bg-background/90 shadow-sm backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Logo />
        <DesktopNav />
        <NavbarAuth />
        <MobileNav />
      </div>
    </header>
  );
};

export default Navbar;
