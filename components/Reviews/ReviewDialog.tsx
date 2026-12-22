"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { ApiError } from "@/lib/api";
import { createReview } from "@/services/my-reviews";
import StarInput from "./StarInput";

type Props = {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  orderId: string;
  listingTitle: string;
  onDone: () => void;
};
const WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export default function ReviewDialog({
  open,
  onOpenChange,
  orderId,
  listingTitle,
  onDone,
}: Props) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const close = (o: boolean) => {
    if (busy) return;
    onOpenChange(o);
  };

  const submit = async () => {
    if (rating < 1) return setError("Choose a star rating");
    setError("");
    setBusy(true);
    try {
      await createReview(orderId, rating, comment.trim() || undefined);
      toast.success("Thanks for your review!");
      setRating(0);
      setComment("");
      onOpenChange(false);
      onDone();
    } catch (e) {
      if (e instanceof ApiError && e.code === "REVIEW_ALREADY_EXISTS") {
        toast.info("You've already reviewed this order.");
        onOpenChange(false);
        onDone();
      } else {
        toast.error(
          e instanceof ApiError ? e.message : "Could not submit your review.",
        );
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Rate your purchase</DialogTitle>
          <DialogDescription className="line-clamp-2">
            {listingTitle}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1">
            <StarInput
              value={rating}
              onChange={(v) => {
                setRating(v);
                setError("");
              }}
              disabled={busy}
            />
            <p className="h-5 text-sm text-muted-foreground" aria-live="polite">
              {WORDS[rating]}
            </p>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
          </div>
          <Textarea
            value={comment}
            maxLength={1000}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell others about the item and the seller (optional)"
            className="min-h-28"
            disabled={busy}
          />
          <p className="text-right text-xs text-muted-foreground">
            {comment.length}/1000
          </p>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => close(false)}
            disabled={busy}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            onClick={submit}
            disabled={busy}
            className="cursor-pointer gap-2"
          >
            {busy && <LoaderCircle className="animate-spin" />} Submit review
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
