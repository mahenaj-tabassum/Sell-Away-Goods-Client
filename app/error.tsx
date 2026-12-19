"use client";

import { useEffect } from "react";
import Link from "next/link";
import { House, RefreshCw } from "lucide-react";
import ErrorArt from "@/components/illustrations/ErrorArt";
import StatusScreen from "@/components/Shared/StatusScreen";
import { Button } from "@/components/ui/button";
import { ctaClass, outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      art={<ErrorArt />}
      eyebrow="Something went wrong"
      title="We hit an unexpected problem"
      description={
        <>
          Please try again. If the problem continues, come back in a few
          minutes.
          {error.digest && (
            <span className="mt-3 block text-xs">Error ID: {error.digest}</span>
          )}
        </>
      }
    >
      <Button
        size="lg"
        onClick={reset}
        className={`${ctaClass} cursor-pointer`}
      >
        <RefreshCw /> Try again
      </Button>
      <Button asChild size="lg" variant="outline" className={outlineCtaClass}>
        <Link href={ROUTES.home}>
          <House /> Back to home
        </Link>
      </Button>
    </StatusScreen>
  );
}
