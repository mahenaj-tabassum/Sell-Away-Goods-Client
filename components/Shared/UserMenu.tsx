"use client";

import Link from "next/link";
import { ChevronDown, LoaderCircle, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSignOut } from "@/hooks/useSignOut";
import { getAccountMenu } from "@/lib/account-menu";
import { getInitials } from "@/lib/utils";

export type MenuUser = {
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
};

export default function UserMenu({ user }: { user: MenuUser }) {
  const { logout, loading } = useSignOut();
  const links = getAccountMenu(user.role);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open account menu"
        className="group flex cursor-pointer items-center gap-1.5 rounded-full p-0.5 pr-2 outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Avatar size="lg">
          <AvatarImage src={user.image ?? undefined} alt={user.name} />
          <AvatarFallback className="bg-accent font-semibold text-primary">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>
        <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64 p-1.5">
        <DropdownMenuLabel className="flex flex-col gap-0.5 px-2 py-2">
          <span className="truncate text-sm font-semibold text-foreground">
            {user.name}
          </span>
          <span className="truncate text-xs font-normal">{user.email}</span>
          <span className="mt-1 w-fit rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold capitalize text-primary">
            {user.role ?? "user"}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {links.map(({ label, href, icon: Icon }) => (
          <DropdownMenuItem
            key={href}
            asChild
            className="cursor-pointer py-2 text-sm"
          >
            <Link href={href}>
              <Icon /> {label}
            </Link>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          disabled={loading}
          onSelect={(e) => {
            e.preventDefault(); // keep the menu open to show the spinner
            logout();
          }}
          className="cursor-pointer py-2 text-sm"
        >
          {loading ? <LoaderCircle className="animate-spin" /> : <LogOut />}
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
