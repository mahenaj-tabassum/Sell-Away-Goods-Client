"use client";

import Image from "next/image";
import { Check, Star, StarOff, Trash2, X } from "lucide-react";
import StatusBadge from "@/components/Dashboard/Shared/StatusBadge";
import ErrorState from "@/components/Shared/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiQuery } from "@/hooks/useApiQuery";
import { personOf } from "@/lib/admin-utils";
import { CONDITION_OPTIONS } from "@/lib/listing-options";
import { fmtDate } from "@/lib/order-utils";
import { formatPrice } from "@/lib/utils";
import { getAdminListing } from "@/services/admin";
import type { AdminListing } from "@/types/admin";
import DetailList from "./DetailList";
import EntityDrawer from "./EntityDrawer";

export type ListingActionKind =
  | "approve"
  | "reject"
  | "remove"
  | "feature"
  | "unfeature";
type Props = {
  id: string;
  onClose: () => void;
  onAction: (kind: ListingActionKind, l: AdminListing) => void;
};

export default function ListingDrawer({ id, onClose, onAction }: Props) {
  const q = useApiQuery(`admin-listing:${id}`, () => getAdminListing(id));
  const l = q.data;
  const removed = !!l?.removalReason || !!l?.isDeleted;
  const seller = personOf(l?.sellerId as never);

  const footer = l && (
    <>
      {["pending", "rejected"].includes(l.status ?? "") && !removed && (
        <Button
          onClick={() => onAction("approve", l)}
          className="cursor-pointer gap-1.5"
        >
          <Check /> Approve
        </Button>
      )}
      {l.status === "pending" && !removed && (
        <Button
          variant="outline"
          onClick={() => onAction("reject", l)}
          className="cursor-pointer gap-1.5"
        >
          <X /> Reject
        </Button>
      )}
      {l.status === "approved" && !removed && (
        <Button
          variant="outline"
          onClick={() => onAction(l.isFeatured ? "unfeature" : "feature", l)}
          className="cursor-pointer gap-1.5"
        >
          {l.isFeatured ? (
            <>
              <StarOff /> Unfeature
            </>
          ) : (
            <>
              <Star /> Feature
            </>
          )}
        </Button>
      )}
      {!removed && l.status !== "sold" && (
        <Button
          variant="destructive"
          onClick={() => onAction("remove", l)}
          className="cursor-pointer gap-1.5"
        >
          <Trash2 /> Remove
        </Button>
      )}
    </>
  );

  return (
    <EntityDrawer
      title="Listing details"
      description={l?.title}
      onClose={onClose}
      footer={footer}
    >
      {q.loading && !l ? (
        <div className="space-y-4">
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
      ) : !l ? (
        <ErrorState message={q.error} onRetry={q.refetch} />
      ) : (
        <>
          {l.images?.length > 0 && (
            <ul className="grid grid-cols-3 gap-2">
              {l.images.map((src, i) => (
                <li
                  key={src}
                  className={
                    i === 0
                      ? "relative col-span-3 aspect-video overflow-hidden rounded-xl bg-muted"
                      : "relative aspect-square overflow-hidden rounded-lg bg-muted"
                  }
                >
                  <Image
                    src={src}
                    alt={`${l.title} (${i + 1})`}
                    fill
                    sizes="(min-width:640px) 480px, 100vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          )}

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge
                status={removed ? "removed" : (l.status ?? "pending")}
              />
              {l.isFeatured && (
                <span className="text-xs font-semibold text-sun">Featured</span>
              )}
              {l.isFeatured && (
                <span className="text-xs font-semibold text-sun">Featured</span>
              )}
            </div>
            <h3 className="font-heading text-xl font-bold">{l.title}</h3>
            <p className="font-heading text-2xl font-bold text-primary">
              {formatPrice(l.price)}
            </p>
          </div>

          {l.removalReason && (
            <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
              <strong>Removed: </strong>
              {l.removalReason}
            </p>
          )}
          {l.rejectionReason && (
            <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
              <strong>Rejected: </strong>
              {l.rejectionReason}
            </p>
          )}

          <DetailList
            items={[
              ["Category", l.categoryId?.name ?? "—"],
              [
                "Condition",
                CONDITION_OPTIONS.find((c) => c.value === l.condition)?.label ??
                  l.condition,
              ],
              ["Location", l.location],
              ["Seller", seller?.businessName || seller?.name || "—"],
              ["Views", l.views],
              ["Created", fmtDate(l.createdAt)],
            ]}
          />
          <div className="space-y-1.5">
            <h4 className="text-sm font-semibold">Description</h4>
            <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {l.description}
            </p>
          </div>
        </>
      )}
    </EntityDrawer>
  );
}
