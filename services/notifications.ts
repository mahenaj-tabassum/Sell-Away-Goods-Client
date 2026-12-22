import { api, toQuery } from "@/lib/api";
import type { AppNotification } from "@/types/notification";

const opts = { handleErrors: false } as const;

export async function getUnreadCount(): Promise<number> {
  const d = await api<number | { count?: number; unreadCount?: number }>(
    "/notifications/unread-count",
    opts,
  );
  return typeof d === "number" ? d : (d.count ?? d.unreadCount ?? 0);
}

export async function getNotifications(limit = 10) {
  const d = await api<{ notifications?: Raw[]; items?: Raw[] } | Raw[]>(
    `/notifications${toQuery({ limit })}`,
    opts,
  );
  const list = Array.isArray(d) ? d : (d.notifications ?? d.items ?? []);
  return list.map(normalize);
}

type Raw = Partial<AppNotification> & { read?: boolean; body?: string };

const normalize = (n: Raw): AppNotification => ({
  _id: String(n._id),
  type: n.type,
  title: n.title ?? "Notification",
  message: n.message ?? n.body,
  link: n.link ?? null,
  isRead: n.isRead ?? n.read ?? false,
  createdAt: n.createdAt ?? new Date().toISOString(),
});

export const markNotificationRead = (id: string) =>
  api(`/notifications/${encodeURIComponent(id)}/read`, {
    ...opts,
    method: "PATCH",
  });

export const markAllNotificationsRead = () =>
  api("/notifications/read-all", { ...opts, method: "PATCH" });
