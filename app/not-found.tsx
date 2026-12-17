import Link from "next/link";
import { House, Search } from "lucide-react";
import Logo from "@/components/Shared/Logo";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col bg-hero">
      <header className="mx-auto w-full max-w-7xl px-4 py-5 lg:px-6">
        <Logo />
      </header>

      <section className="flex flex-1 items-center justify-center px-4 pb-24 text-center">
        <div className="mx-auto max-w-lg">
          <p
            aria-hidden="true"
            className="font-heading text-[clamp(6rem,22vw,11rem)] font-bold leading-none tracking-tight text-primary/20"
          >
            404
          </p>

          <h1 className="-mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:-mt-8">
            This page has found a new home
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist, was removed, or
            the link is incorrect. Let&apos;s get you back to something useful.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-xl bg-sun px-7 text-base font-semibold text-sun-foreground transition-transform hover:-translate-y-0.5 hover:bg-sun/90"
            >
              <Link href={ROUTES.home}>
                <House className="size-4" />
                Back to home
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-xl border-primary bg-transparent px-7 text-base font-semibold text-primary transition-transform hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary"
            >
              <Link href={ROUTES.browse}>
                <Search className="size-4" />
                Browse listings
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
