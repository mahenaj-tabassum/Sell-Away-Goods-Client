"use client";

import { MoreHorizontal, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type MenuAction = {
  label: string;
  icon?: LucideIcon;
  onSelect: () => void;
  destructive?: boolean;
  hidden?: boolean;
};

export default function RowMenu({
  actions,
  label,
}: {
  actions: MenuAction[];
  label: string;
}) {
  const visible = actions.filter((a) => !a.hidden);
  if (visible.length === 0) return null;

  return (
    // modal={false}: opening a dialog from a modal menu can leave the page unclickable
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          className="cursor-pointer"
        >
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        {visible.map(({ label: l, icon: Icon, onSelect, destructive }) => (
          <DropdownMenuItem
            key={l}
            variant={destructive ? "destructive" : "default"}
            onSelect={onSelect}
            className="cursor-pointer py-2"
          >
            {Icon && <Icon />} {l}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
