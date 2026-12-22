"use client";

import { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api";
import { downloadReceipt } from "@/services/orders";

type Props = { orderId: string; full?: boolean };

export default function ReceiptButton({ orderId, full }: Props) {
  const [busy, setBusy] = useState(false);

  const onClick = async () => {
    setBusy(true);
    try {
      await downloadReceipt(orderId);
    } catch (e) {
      toast.error(
        e instanceof ApiError ? e.message : "Could not download the receipt.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <Button
      variant="outline"
      size={full ? "lg" : "sm"}
      disabled={busy}
      onClick={onClick}
      className={
        full
          ? "h-11 w-full cursor-pointer gap-2 rounded-xl"
          : "cursor-pointer gap-1.5"
      }
    >
      {busy ? <LoaderCircle className="animate-spin" /> : <Download />} Receipt
    </Button>
  );
}
