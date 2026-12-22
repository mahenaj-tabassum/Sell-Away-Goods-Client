"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import {
  Bell,
  Boxes,
  CheckCheck,
  CreditCard,
  RefreshCw,
  ShoppingBag,
  Star,
  Store,
  type LucideIcon,
} from "lucide-react";
import NotificationsArt from "@/components/illustrations/NotificationsArt";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/lib/auth-client";
import { safeRedirect } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { AppNotification } from "@/types/notification";
import { useNotifications } from "./NotificationProvider";

function iconFor(type?: string): LucideIcon {
  const t = (type ?? "").toLowerCase();
  if (t.includes("listing")) return Boxes;
  if (t.includes("payment") || t.includes("refund")) return CreditCard;
  if (t.includes("order")) return ShoppingBag;
  if (t.includes("seller") || t.includes("application")) return Store;
  if (t.includes("review")) return Star;
  return Bell;
}

export default function NotificationBell() {
  const { data: session } = useSession();
  const router = useRouter();
  const { unread, items, loading, error, loadList, markRead, markAllRead } =
    useNotifications();
  const [open, setOpen] = useState(false);

  if (!session) return null;

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) loadList(); // fresh list every time it opens
  };

  const openItem = (n: AppNotification) => {
    if (!n.isRead) markRead(n._id);
    setOpen(false);
    const href = safeRedirect(n.link);
    if (href) router.push(href);
  };

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={
            unread > 0 ? `Notifications, ${unread} unread` : "Notifications"
          }
          className="relative cursor-pointer rounded-full"
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 grid min-w-4.5 place-items-center rounded-full bg-sun px-1 text-[10px] font-bold leading-4.5 text-sun-foreground ring-2 ring-background"
            >
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-88 max-w-[calc(100vw-1.5rem)] gap-0 p-0"
      >
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="font-heading text-base font-semibold">
            Notifications
          </h2>
          <Button
            variant="ghost"
            size="sm"
            disabled={unread === 0}
            onClick={markAllRead}
            className="h-8 cursor-pointer gap-1.5 px-2 text-primary hover:text-primary"
          >
            <CheckCheck /> Mark all read
          </Button>
        </div>

        <div className="max-h-96 overflow-y-auto">
          {loading && !items ? (
            <div className="space-y-3 p-4" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex gap-3">
                  <Skeleton className="size-10 shrink-0 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : error && !items ? (
            <div className="flex flex-col items-center gap-2 px-6 py-8 text-center">
              <p className="text-sm text-muted-foreground">
                Couldn&apos;t load your notifications.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={loadList}
                className="cursor-pointer gap-1.5"
              >
                <RefreshCw /> Try again
              </Button>
            </div>
          ) : !items || items.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-8 text-center">
              <div className="w-32">
                <NotificationsArt />
              </div>
              <h3 className="mt-2 font-heading text-base font-semibold">
                You&apos;re all caught up
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Order, payment and listing updates will show up here.
              </p>
            </div>
          ) : (
            <ul className="divide-y">
              {items.map((n) => {
                const Icon = iconFor(n.type);
                return (
                  <li key={n._id}>
                    <button
                      type="button"
                      onClick={() => openItem(n)}
                      className={cn(
                        "flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-accent",
                        !n.isRead && "bg-accent/50",
                      )}
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <span
                            className={cn(
                              "line-clamp-1 text-sm",
                              n.isRead ? "font-medium" : "font-semibold",
                            )}
                          >
                            {n.title}
                          </span>
                          {!n.isRead && (
                            <span
                              aria-label="Unread"
                              className="mt-1.5 size-2 shrink-0 rounded-full bg-sun"
                            />
                          )}
                        </span>
                        {n.message && (
                          <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">
                            {n.message}
                          </span>
                        )}
                        <span className="mt-1 block text-[11px] text-muted-foreground">
                          {formatDistanceToNow(new Date(n.createdAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
