"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  /** Ask for a reason (reject / remove / refund). Passed to onConfirm. */
  reason?: {
    label?: string;
    placeholder?: string;
    minLength?: number;
    maxLength?: number;
  };
  /** Throw inside to keep the dialog open (e.g. after toasting an error). */
  onConfirm: (reason?: string) => Promise<void> | void;
};

export default function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive,
  reason,
  onConfirm,
}: Props) {
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const min = reason?.minLength ?? 5;
  const invalid = !!reason && text.trim().length < min;

  const handleOpenChange = (next: boolean) => {
    if (busy) return;
    if (!next) setText("");
    onOpenChange(next);
  };

  const confirm = async (e: React.MouseEvent) => {
    e.preventDefault(); // keep open while the request runs
    if (invalid) return;
    setBusy(true);
    try {
      await onConfirm(reason ? text.trim() : undefined);
      setText("");
      onOpenChange(false);
    } catch {
      /* the caller shows the error toast; dialog stays open */
    } finally {
      setBusy(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>

        {reason && (
          <div className="space-y-2">
            <Label htmlFor="confirm-reason">{reason.label ?? "Reason"}</Label>
            <Textarea
              id="confirm-reason"
              value={text}
              maxLength={reason.maxLength ?? 500}
              onChange={(e) => setText(e.target.value)}
              placeholder={reason.placeholder ?? "Write a short reason…"}
              aria-invalid={text.length > 0 && invalid}
            />
            {text.length > 0 && invalid && (
              <p role="alert" className="text-xs text-destructive">
                Please write at least {min} characters.
              </p>
            )}
          </div>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={busy} className="cursor-pointer">
            {cancelLabel}
          </AlertDialogCancel>
          <AlertDialogAction
            variant={destructive ? "destructive" : "default"}
            disabled={busy || invalid}
            onClick={confirm}
            className="cursor-pointer gap-2"
          >
            {busy && <LoaderCircle className="animate-spin" />}
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
