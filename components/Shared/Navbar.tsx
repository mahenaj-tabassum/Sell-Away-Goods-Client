"use client";

import Link from "next/link";
import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useScrolled } from "@/Hooks/useScrolled";
import { ROUTES } from "@/lib/constants";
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
      <div className="mx-auto flex h-18 items-center justify-between gap-4 px-4 lg:px-6">
        <Logo />
        <DesktopNav />

        {/* Right side (desktop). Swap the buttons for a profile dropdown once auth is wired. */}
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button asChild variant="outline">
            <Link href={ROUTES.login}>Login</Link>
          </Button>
          <Button asChild>
            <Link href={ROUTES.register}>Register</Link>
          </Button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
};

export default Navbar;
