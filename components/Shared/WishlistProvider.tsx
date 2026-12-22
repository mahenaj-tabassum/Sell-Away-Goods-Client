"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ApiError } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import {
  addToWishlist,
  getWishlistIds,
  removeFromWishlist,
} from "@/services/wishlist";

type Ctx = {
  isSaved: (id: string) => boolean;
  isBusy: (id: string) => boolean;
  toggle: (id: string) => Promise<void>;
};

const WishlistContext = createContext<Ctx>({
  isSaved: () => false,
  isBusy: () => false,
  toggle: async () => {},
});

export const useWishlist = () => useContext(WishlistContext);

export default function WishlistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data: session } = useSession();
  const userId = session?.user.id;
  const [ids, setIds] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<Set<string>>(new Set());

  // Load saved ids once per login (renders every heart icon)
  useEffect(() => {
    if (!userId) {
      setIds(new Set());
      return;
    }
    let off = false;
    getWishlistIds()
      .then((list) => !off && setIds(new Set(list)))
      .catch(() => {});
    return () => {
      off = true;
    };
  }, [userId]);

  const toggle = useCallback(
    async (id: string) => {
      if (!userId) {
        toast.info("Log in to save listings");
        const here = window.location.pathname + window.location.search;
        router.push(`/login?redirect=${encodeURIComponent(here)}`);
        return;
      }
      const wasSaved = ids.has(id);
      const set = (on: boolean) =>
        setIds((prev) => {
          const next = new Set(prev);
          if (on) next.add(id);
          else next.delete(id);
          return next;
        });

      set(!wasSaved); // optimistic
      setBusy((p) => new Set(p).add(id));
      try {
        if (wasSaved) await removeFromWishlist(id);
        else await addToWishlist(id);
        toast.success(wasSaved ? "Removed from wishlist" : "Saved to wishlist");
      } catch (e) {
        const code = e instanceof ApiError ? e.code : undefined;
        if (code !== "ALREADY_IN_WISHLIST" && code !== "NOT_IN_WISHLIST") {
          set(wasSaved); // revert
          toast.error(
            e instanceof ApiError
              ? e.message
              : "Could not update your wishlist",
          );
        }
      } finally {
        setBusy((p) => {
          const next = new Set(p);
          next.delete(id);
          return next;
        });
      }
    },
    [ids, userId, router],
  );

  const value = useMemo<Ctx>(
    () => ({
      isSaved: (id) => ids.has(id),
      isBusy: (id) => busy.has(id),
      toggle,
    }),
    [ids, busy, toggle],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}
