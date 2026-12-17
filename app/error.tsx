"use client";

import { useEffect } from "react";
import Link from "next/link";
import { House, RotateCw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    <main className="grid min-h-screen place-items-center bg-background px-4 py-16">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-destructive/10 text-destructive">
          <TriangleAlert className="size-8" strokeWidth={2} />
        </span>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Something went wrong
        </h1>
        <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
          We hit an unexpected problem while loading this page. You can try
          again, or head back to the homepage.
        </p>

        {error.digest && (
          <p className="mt-4 rounded-md bg-muted px-3 py-1.5 font-mono text-xs text-muted-foreground">
            Error ID: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={reset}
            size="lg"
            className="h-11 rounded-xl px-6 text-base font-semibold"
          >
            <RotateCw className="size-4" />
            Try again
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-11 rounded-xl border-primary px-6 text-base font-semibold text-primary hover:bg-primary/10 hover:text-primary"
          >
            <Link href={ROUTES.home}>
              <House className="size-4" />
              Back to home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
