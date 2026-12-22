import Image from "next/image";
import { ImageOff, Lock, ShieldCheck, Undo2 } from "lucide-react";
import ConditionBadge from "@/components/Listings/ConditionBadge";
import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import type { Condition } from "@/types/listing";

export type CheckoutListing = {
  id: string;
  title: string;
  image?: string;
  price: number;
  condition: Condition;
  location: string;
  seller: string;
};

export default function OrderSummary({ listing }: { listing: CheckoutListing }) {
  return (
    <Card className="gap-5 p-5">
      <h2 className="font-heading text-lg font-semibold">Order summary</h2>

      <div className="flex gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
          {listing.image ? (
            <Image src={listing.image} alt="" fill sizes="80px" className="object-cover" />
          ) : (
            <span className="grid size-full place-items-center text-muted-foreground"><ImageOff /></span>
          )}
        </div>
        <div className="min-w-0 space-y-1.5">
          <p className="line-clamp-2 font-semibold leading-snug">{listing.title}</p>
          <ConditionBadge condition={listing.condition} />
          <p className="truncate text-xs text-muted-foreground">Sold by {listing.seller} · {listing.location}</p>
        </div>
      </div>

      <dl className="space-y-2 border-t pt-4 text-sm">
        <div className="flex justify-between"><dt className="text-muted-foreground">Item price</dt><dd>{formatPrice(listing.price)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd className="text-muted-foreground">Arranged with seller</dd></div>
        <div className="flex items-baseline justify-between border-t pt-3">
          <dt className="font-semibold">Total</dt>
          <dd className="font-heading text-2xl font-bold text-primary">{formatPrice(listing.price)}</dd>
        </div>
      </dl>
      <p className="text-xs text-muted-foreground">The final amount is confirmed by our server when you pay.</p>

      <ul className="space-y-2 border-t pt-4 text-xs text-muted-foreground">
        <li className="flex items-center gap-2"><Lock className="size-4 text-primary" /> Secure payment via Stripe</li>
        <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary" /> Verified seller, moderated listing</li>
        <li className="flex items-center gap-2"><Undo2 className="size-4 text-primary" /> Refund requests before delivery</li>
      </ul>
    </Card>
  );
}