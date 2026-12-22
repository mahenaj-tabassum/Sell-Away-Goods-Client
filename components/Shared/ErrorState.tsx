"use client";

import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import ErrorArt from "@/components/illustrations/ErrorArt";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Props = {
  title?: string;
  message?: string;
  /** Client pages pass their refetch; server pages can omit it (router.refresh is used). */
  onRetry?: () => void;
  className?: string;
};

export default function ErrorState({
  title = "We couldn't load this",
  message = "Something went wrong while loading. Please try again.",
  onRetry,
  className,
}: Props) {
  const router = useRouter();

  return (
    <Card
      role="alert"
      className={cn("items-center gap-2 px-6 py-10 text-center", className)}
    >
      <div className="w-28">
        <ErrorArt />
      </div>
      <h3 className="font-heading text-lg font-semibold">{title}</h3>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      <Button
        variant="outline"
        onClick={onRetry ?? (() => router.refresh())}
        className="mt-2 cursor-pointer gap-2"
      >
        <RefreshCw /> Try again
      </Button>
    </Card>
  );
}
