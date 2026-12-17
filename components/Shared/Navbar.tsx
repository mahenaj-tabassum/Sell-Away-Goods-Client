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
import { ArrowRight } from "lucide-react";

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

        {/* Right side (desktop). Swap the buttons for a profile dropdown once auth is wired. */}
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />

          <Button
            asChild
            variant="ghost"
            className="h-10 rounded-full px-5 font-medium text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
          >
            <Link href={ROUTES.login}>Login</Link>
          </Button>

          <Button
            asChild
            className="group relative isolate h-10 overflow-hidden rounded-full px-5 font-semibold shadow-md shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/35 active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none"
          >
            <Link href={ROUTES.register}>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/2 translate-x-[-150%] -skew-x-12 bg-linear-to-r from-transparent via-primary-foreground/25 to-transparent group-hover:translate-x-[300%] group-hover:transition-transform group-hover:duration-700 motion-reduce:hidden"
              />
              Register
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
};

export default Navbar;
