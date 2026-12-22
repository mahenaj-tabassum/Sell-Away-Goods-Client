"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import ConfirmDialog from "@/components/Shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAction } from "@/hooks/useAction";
import { ApiError } from "@/lib/api";
import { banUser, promoteUser, unbanUser } from "@/services/admin";
import type { AdminUser } from "@/types/admin";

export type UserActionKind = "ban" | "unban" | "promote";
export type UserActionTarget = { kind: UserActionKind; user: AdminUser } | null;

function PromoteDialog({
  user,
  onClose,
  onDone,
}: {
  user: AdminUser;
  onClose: () => void;
  onDone: () => void;
}) {
  const [biz, setBiz] = useState(user.businessName ?? "");
  const [desc, setDesc] = useState(user.businessDescription ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (biz.trim() && biz.trim().length < 2)
      return setError("Business name needs at least 2 characters");
    setBusy(true);
    try {
      await promoteUser(user._id, {
        businessName: biz.trim() || undefined,
        businessDescription: desc.trim() || undefined,
      });
      toast.success(`${user.name} is now an approved seller`);
      onDone();
      onClose();
    } catch (e) {
      toast.error(
        e instanceof ApiError ? e.message : "Could not promote this user.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && !busy && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Promote to seller</DialogTitle>
          <DialogDescription>
            {user.name} will be able to create listings right away. Business
            details are optional.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="promote-biz">Business name</Label>
            <Input
              id="promote-biz"
              value={biz}
              onChange={(e) => {
                setBiz(e.target.value);
                setError("");
              }}
              aria-invalid={!!error}
            />
            {error && (
              <p role="alert" className="text-xs text-destructive">
                {error}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="promote-desc">Business description</Label>
            <Textarea
              id="promote-desc"
              value={desc}
              maxLength={1000}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            disabled={busy}
            onClick={onClose}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            disabled={busy}
            onClick={submit}
            className="cursor-pointer gap-2"
          >
            {busy && <LoaderCircle className="animate-spin" />} Promote
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function UserActionDialogs({
  target,
  onClose,
  onDone,
}: {
  target: UserActionTarget;
  onClose: () => void;
  onDone: () => void;
}) {
  const run = useAction(onDone);
  const u = target?.user;

  return (
    <>
      <ConfirmDialog
        open={target?.kind === "ban"}
        onOpenChange={(o) => !o && onClose()}
        destructive
        title={`Ban ${u?.name}?`}
        description="They won't be able to log in or use the platform until you unban them. Existing orders are kept."
        confirmLabel="Ban user"
        onConfirm={run(() => banUser(u!._id), "User banned")}
      />
      <ConfirmDialog
        open={target?.kind === "unban"}
        onOpenChange={(o) => !o && onClose()}
        title={`Unban ${u?.name}?`}
        description="Their account will be restored and they can log in again."
        confirmLabel="Unban user"
        onConfirm={run(() => unbanUser(u!._id), "User unbanned")}
      />
      {target?.kind === "promote" && (
        <PromoteDialog user={target.user} onClose={onClose} onDone={onDone} />
      )}
    </>
  );
}
