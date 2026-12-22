"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMe } from "@/hooks/useMe";
import { useSession } from "@/lib/auth-client";
import { ROUTES } from "@/lib/constants";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";
import NotificationBell from "@/components/Notifications/NotificationBell";

export default function NavbarAuth() {
  const { data: session, isPending } = useSession();
  const me = useMe(session?.user.id);

  // Actual role is used to determine the effective menu role.
  const actualRole = me?.role ?? session?.user.role;

  // Pending/rejected sellers should see buyer navigation.
  const menuRole =
    actualRole === "seller" && me?.sellerStatus !== "approved"
      ? "user"
      : actualRole;

  return (
    <div className="hidden items-center gap-2 lg:flex">
      <ThemeToggle />

      {isPending ? (
        // Keeps the layout stable so the navbar doesn't jump after hydration.
        <Skeleton className="size-10 rounded-full" />
      ) : session ? (
        <>
          <NotificationBell />

          <UserMenu
            user={{
              ...session.user,
              role: menuRole,
              image: me?.profileImage ?? session.user.image,
            }}
          />
        </>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}
