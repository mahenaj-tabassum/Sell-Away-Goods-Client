"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import { NAV_LINKS, ROUTES } from "@/lib/constants";
import { isActivePath } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** Theme switch + hamburger. The menu opens as a side sheet. */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <div className="flex items-center gap-1 lg:hidden">
      <ThemeToggle />

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu className="size-6" />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="flex w-[300px] flex-col gap-0 p-0"
        >
          <SheetHeader className="border-b p-4 text-left">
            <SheetTitle asChild>
              <div>
                <Logo onClick={close} />
              </div>
            </SheetTitle>
            <SheetDescription className="sr-only">
              Site navigation
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
            <SearchBar onSubmitted={close} />

            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-accent",
                      active ? "bg-accent text-primary" : "text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto grid grid-cols-2 gap-3">
              <Button asChild variant="outline" size="lg">
                <Link href={ROUTES.login} onClick={close}>
                  Login
                </Link>
              </Button>
              <Button asChild size="lg">
                <Link href={ROUTES.register} onClick={close}>
                  Register
                </Link>
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
