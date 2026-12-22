"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/components/Shared/WishlistProvider";
import { cn } from "@/lib/utils";

type Props = {
  listingId: string;
  variant?: "icon" | "full";
  className?: string;
};

export default function WishlistButton({
  listingId,
  variant = "icon",
  className,
}: Props) {
  const { isSaved, isBusy, toggle } = useWishlist();
  const saved = isSaved(listingId);

  if (variant === "full") {
    return (
      <Button
        type="button"
        variant="outline"
        disabled={isBusy(listingId)}
        onClick={() => toggle(listingId)}
        aria-pressed={saved}
        className={cn(
          "h-11 w-full cursor-pointer gap-2 rounded-xl border-primary bg-transparent font-semibold text-primary hover:bg-primary/10 hover:text-primary",
          className,
        )}
      >
        <Heart className={cn(saved && "fill-current")} />
        {saved ? "Saved to wishlist" : "Save to wishlist"}
      </Button>
    );
  }

  return (
    <button
      type="button"
      disabled={isBusy(listingId)}
      onClick={() => toggle(listingId)}
      aria-pressed={saved}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      className={cn(
        "grid size-9 cursor-pointer place-items-center rounded-full bg-card text-foreground shadow-sm ring-1 ring-border transition-transform hover:scale-110 disabled:opacity-60",
        className,
      )}
    >
      <Heart
        className={cn("size-4.5", saved && "fill-destructive text-destructive")}
      />
    </button>
  );
}
