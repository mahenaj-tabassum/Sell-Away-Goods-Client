"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LoaderCircle, LogOut, Menu } from "lucide-react";
import NotificationBell from "@/components/Notifications/NotificationBell";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import { useMe } from "@/hooks/useMe";
import { useSignOut } from "@/hooks/useSignOut";
import { getAccountMenu } from "@/lib/account-menu";
import { useSession } from "@/lib/auth-client";
import { NAV_LINKS, ROUTES } from "@/lib/constants";
import { isActivePath } from "@/lib/navigation";
import { cn, getInitials } from "@/lib/utils";

/** Theme switch + hamburger. The menu opens as a side sheet. */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const me = useMe(session?.user.id);
  const { logout, loading } = useSignOut();

  const close = () => setOpen(false);

  // Get the actual role from the latest available user information.
  const actualRole = me?.role ?? session?.user.role;

  // Pending/rejected sellers retain buyer navigation.
  const role =
    actualRole === "seller" && me?.sellerStatus !== "approved"
      ? "user"
      : actualRole;

  return (
    <div className="flex items-center gap-1 lg:hidden">
      {session && <NotificationBell />}
      <ThemeToggle />

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu className="size-6" />
          </Button>
        </SheetTrigger>

        <SheetContent side="right" className="flex w-75 flex-col gap-0 p-0">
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

            <div className="mt-auto">
              {isPending ? (
                <Skeleton className="h-24 w-full rounded-xl" />
              ) : session ? (
                <div className="space-y-3 border-t pt-4">
                  <div className="flex items-center gap-3">
                    <Avatar size="lg">
                      <AvatarImage
                        src={
                          me?.profileImage ?? session.user.image ?? undefined
                        }
                        alt={session.user.name}
                      />

                      <AvatarFallback className="bg-accent font-semibold text-primary">
                        {getInitials(session.user.name)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {session.user.name}
                      </p>

                      <p className="truncate text-xs capitalize text-muted-foreground">
                        {role ?? "user"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    {getAccountMenu(role).map(({ label, href, icon: Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={close}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                      >
                        <Icon className="size-4 text-muted-foreground" />
                        {label}
                      </Link>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    size="lg"
                    disabled={loading}
                    onClick={logout}
                    className="h-11 w-full cursor-pointer gap-2 border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    {loading ? (
                      <LoaderCircle className="animate-spin" />
                    ) : (
                      <LogOut />
                    )}
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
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
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
