import Image from "next/image";
import Link from "next/link";
import { ImageOff, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import type { Listing } from "@/types/listing";
import ConditionBadge from "./ConditionBadge";
import WishlistButton from "./WishlistButton";

export default function ListingCard({ listing, priority }: { listing: Listing; priority?: boolean }) {
  const image = listing.images?.[0];
  const href = `/listings/${listing._id}`;

  return (
    <Card className="group/listing h-full gap-0 py-0 transition-shadow hover:shadow-md">
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        <Link href={href} aria-label={`View ${listing.title}`} className="absolute inset-0 block">
          {image ? (
            <Image
              src={image}
              alt={listing.title}
              fill
              priority={priority}
              sizes="(min-width:1280px) 25vw, (min-width:640px) 45vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover/listing:scale-105"
            />
          ) : (
            <span className="grid size-full place-items-center text-muted-foreground">
              <ImageOff className="size-8" />
            </span>
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          <ConditionBadge condition={listing.condition} />
          {listing.isFeatured && (
            <Badge className="h-6 bg-sun px-2.5 text-sun-foreground">Featured</Badge>
          )}
        </div>
        <WishlistButton listingId={listing._id} className="absolute right-3 top-3" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          {listing.categoryId?.name}
        </p>
        <h3 className="line-clamp-1 font-heading text-base font-semibold">
          <Link href={href} className="hover:text-primary">{listing.title}</Link>
        </h3>
        <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">{listing.description}</p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" />
          <span className="truncate">{listing.location}</span>
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <p className="font-heading text-xl font-bold text-primary">{formatPrice(listing.price)}</p>
          <Button
            asChild
            variant="outline"
            className="h-9 rounded-lg border-primary bg-transparent px-3 font-semibold text-primary hover:bg-primary/10 hover:text-primary"
          >
            <Link href={href}>View Details</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}