"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSession } from "@/lib/auth-client";
import {
  getNotifications,
  getUnreadCount,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/services/notifications";
import type { AppNotification } from "@/types/notification";

const POLL_MS = 45_000; // inside the 30–60 s window

type Ctx = {
  unread: number;
  items: AppNotification[] | null;
  loading: boolean;
  error: boolean;
  loadList: () => Promise<void>;
  markRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
};

const NotificationContext = createContext<Ctx>({
  unread: 0,
  items: null,
  loading: false,
  error: false,
  loadList: async () => {},
  markRead: async () => {},
  markAllRead: async () => {},
});

export const useNotifications = () => useContext(NotificationContext);

export default function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const userId = session?.user.id;
  const [unread, setUnread] = useState(0);
  const [items, setItems] = useState<AppNotification[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // poll the unread count; pause while the tab is hidden
  useEffect(() => {
    if (!userId) {
      setUnread(0);
      setItems(null);
      return;
    }
    let off = false;
    const tick = async () => {
      if (document.hidden) return;
      try {
        const n = await getUnreadCount();
        if (!off) setUnread(n);
      } catch {
        /* silent: the bell just keeps its last number */
      }
    };
    tick();
    const timer = setInterval(tick, POLL_MS);
    const onVisible = () => !document.hidden && tick();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      off = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [userId]);

  const loadList = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setItems(await getNotifications(10));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const resync = useCallback(() => {
    getUnreadCount()
      .then(setUnread)
      .catch(() => {});
  }, []);

  const markRead = useCallback(
    async (id: string) => {
      let wasUnread = false;
      setItems((list) =>
        list
          ? list.map((n) => {
              if (n._id === id && !n.isRead) wasUnread = true;
              return n._id === id ? { ...n, isRead: true } : n;
            })
          : list,
      );
      if (wasUnread) setUnread((n) => Math.max(0, n - 1));
      try {
        await markNotificationRead(id);
      } catch {
        resync();
      }
    },
    [resync],
  );

  const markAllRead = useCallback(async () => {
    setItems((list) => list?.map((n) => ({ ...n, isRead: true })) ?? list);
    setUnread(0);
    try {
      await markAllNotificationsRead();
    } catch {
      resync();
    }
  }, [resync]);

  const value = useMemo(
    () => ({ unread, items, loading, error, loadList, markRead, markAllRead }),
    [unread, items, loading, error, loadList, markRead, markAllRead],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}
