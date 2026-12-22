"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError } from "@/lib/api";
import { approveRefund, rejectRefund } from "@/services/admin";

export type RefundTarget = { mode: "approve" | "reject"; orderId: string; label: string } | null;

function Inner({ target, onClose, onDone }: { target: NonNullable<RefundTarget>; onClose: () => void; onDone: () => void }) {
  const approve = target.mode === "approve";
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!approve && note.trim().length < 5) return setError("Write at least 5 characters so the buyer knows why.");
    setBusy(true);
    try {
      const r = approve ? await approveRefund(target.orderId, note.trim() || undefined) : await rejectRefund(target.orderId, note.trim());
      // approve can return 202 "processing": the Stripe webhook finishes it
      toast.success(r.message ?? (approve ? "Refund approved" : "Refund rejected"));
      onDone();
      onClose();
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : "Could not update the refund.");
      if (e instanceof ApiError && e.status === 409) { onDone(); onClose(); }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && !busy && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{approve ? "Approve this refund?" : "Reject this refund?"}</DialogTitle>
          <DialogDescription>
            {approve ? `The payment for ${target.label} is returned to the buyer through Stripe. This may take a moment to finish.` : `The buyer will see your note. ${target.label} stays as it is.`}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="refund-note">{approve ? "Note to the buyer (optional)" : "Why is it rejected?"}</Label>
          <Textarea id="refund-note" value={note} maxLength={500} onChange={(e) => { setNote(e.target.value); setError(""); }} aria-invalid={!!error} />
          {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" disabled={busy} onClick={onClose} className="cursor-pointer">Cancel</Button>
          <Button variant={approve ? "default" : "destructive"} disabled={busy} onClick={submit} className="cursor-pointer gap-2">
            {busy && <LoaderCircle className="animate-spin" />} {approve ? "Approve refund" : "Reject refund"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function RefundDialog({ target, onClose, onDone }: { target: RefundTarget; onClose: () => void; onDone: () => void }) {
  if (!target) return null;
  return <Inner key={`${target.orderId}:${target.mode}`} target={target} onClose={onClose} onDone={onDone} />;
}