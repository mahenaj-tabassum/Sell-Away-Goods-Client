"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LoaderCircle, LogOut, Store } from "lucide-react";
import NotificationBell from "@/components/Notifications/NotificationBell";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import Logo from "@/components/Shared/Logo";
import ThemeToggle from "@/components/Shared/ThemeToggle";
import UserMenu, { type MenuUser } from "@/components/Shared/UserMenu";
import { useSignOut } from "@/hooks/useSignOut";
import { getSidebarNav } from "@/lib/account-menu";
import { ROUTES } from "@/lib/constants";

function AppSidebar({ role }: { role?: string | null }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const { logout, loading } = useSignOut();
  const items = getSidebarNav(role);

  // Only the most specific (longest) matching link is active.
  const activeHref = items
    .map((i) => i.href)
    .filter((href) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-6 py-4">
        <Logo />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-5 py-4">
          <SidebarGroupLabel className="px-3 capitalize">
            {role ?? "user"} menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {items.map(({ label, href, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    asChild
                    isActive={href === activeHref}
                    size="lg"
                    className="gap-3 rounded-lg px-3"
                  >
                    <Link href={href} onClick={() => setOpenMobile(false)}>
                      <Icon />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-1 border-t px-5 py-4">
        <SidebarMenuButton asChild size="lg" className="gap-3 rounded-lg px-3">
          <Link href={ROUTES.browse}>
            <Store />
            <span>Back to marketplace</span>
          </Link>
        </SidebarMenuButton>
        <SidebarMenuButton
          size="lg"
          disabled={loading}
          onClick={logout}
          className="cursor-pointer gap-3 rounded-lg px-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          {loading ? <LoaderCircle className="animate-spin" /> : <LogOut />}
          <span>Logout</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}

export default function DashboardShell({
  user,
  children,
}: {
  user: MenuUser;
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar role={user.role} />

      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b bg-background/90 px-4 backdrop-blur-md md:px-6">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="cursor-pointer" />
            <p className="hidden text-sm font-medium capitalize text-muted-foreground sm:block">
              {user.role ?? "user"} dashboard
            </p>
          </div>
          <div className="flex items-center gap-2">
            <NotificationBell />
            <ThemeToggle />
            <UserMenu user={user} />
          </div>
        </header>

        <div className="flex-1 p-4 md:p-6 lg:p-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
