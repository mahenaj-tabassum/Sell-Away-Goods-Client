"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  Eye,
  Link2,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Undo2,
} from "lucide-react";
import { toast } from "react-toastify";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useSession } from "@/lib/auth-client";
import { ctaClass } from "@/lib/button-styles";
import { cn, formatPrice } from "@/lib/utils";
import type { Listing } from "@/types/listing";
import ConditionBadge from "./ConditionBadge";
import WishlistButton from "./WishlistButton";

export default function BuyBox({ listing }: { listing: Listing }) {
  const { data: session } = useSession();
  const isOwner = session?.user.id === listing.sellerId?._id;
  const sold = listing.status === "sold";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  return (
    <Card className="gap-5 p-5">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <ConditionBadge condition={listing.condition} />
          {listing.isFeatured && (
            <Badge className="h-6 bg-sun px-2.5 text-sun-foreground">
              Featured
            </Badge>
          )}
        </div>
        <h1 className="text-balance font-heading text-2xl font-bold leading-snug">
          {listing.title}
        </h1>
        <p className="font-heading text-3xl font-bold text-primary">
          {formatPrice(listing.price)}
        </p>
      </div>

      <ul className="space-y-2 text-sm text-muted-foreground">
        <li className="flex items-center gap-2">
          <MapPin className="size-4" /> {listing.location}
        </li>
        <li className="flex items-center gap-2">
          <Eye className="size-4" /> {listing.views} views
        </li>
        <li className="text-xs">
          Listed{" "}
          {formatDistanceToNow(new Date(listing.createdAt), {
            addSuffix: true,
          })}
        </li>
      </ul>

      <div className="space-y-3">
        {sold ? (
          <Button disabled className="h-12 w-full rounded-xl text-base">
            This item has been sold
          </Button>
        ) : isOwner ? (
          <p className="rounded-xl bg-accent px-4 py-3 text-center text-sm font-medium">
            This is your listing
          </p>
        ) : (
          <Button asChild size="lg" className={cn(ctaClass, "w-full")}>
            <Link href={`/checkout/${listing._id}`}>
              <ShoppingBag /> Buy Now
            </Link>
          </Button>
        )}
        <WishlistButton listingId={listing._id} variant="full" />
        <Button
          type="button"
          variant="ghost"
          onClick={copyLink}
          className="h-10 w-full cursor-pointer gap-2 text-muted-foreground"
        >
          <Link2 /> Copy link
        </Button>
      </div>

      <ul className="space-y-2 border-t pt-4 text-xs text-muted-foreground">
        <li className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-primary" /> Secure online payment
        </li>
        <li className="flex items-center gap-2">
          <Undo2 className="size-4 text-primary" /> Request a refund before
          delivery
        </li>
      </ul>
    </Card>
  );
}
