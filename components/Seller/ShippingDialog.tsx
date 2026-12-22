"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { shortId, type OrderRow } from "@/lib/order-utils";

export default function ShippingDialog({
  row,
  onClose,
}: {
  row: OrderRow | null;
  onClose: () => void;
}) {
  const s = row?.shipping;
  return (
    <Dialog open={!!row} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ship to</DialogTitle>
          <DialogDescription>
            {row && `Order ${shortId(row.id)} · ${row.title}`}
          </DialogDescription>
        </DialogHeader>
        {s && (
          <address className="space-y-1 text-sm not-italic">
            <p className="font-semibold">{s.fullName}</p>
            <p>{s.address}</p>
            <p>
              {s.city}
              {s.postalCode ? `, ${s.postalCode}` : ""}
            </p>
            <p>
              <a
                href={`tel:${s.phone.replace(/[^+\d]/g, "")}`}
                className="text-primary hover:underline"
              >
                {s.phone}
              </a>
            </p>
          </address>
        )}
      </DialogContent>
    </Dialog>
  );
}
