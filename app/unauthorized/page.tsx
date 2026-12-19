import Link from "next/link";
import { House, LayoutDashboard, ShieldAlert } from "lucide-react";
import Logo from "@/components/Shared/Logo";
import MarketArt from "@/components/Shared/MarketArt";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export const metadata = { title: "Access denied" };

export default function UnauthorizedPage() {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-hero">
      <MarketArt
        pieces={[
          { name: "box", className: "-bottom-2 -left-4 w-40 md:w-56" },
          { name: "bag", className: "-bottom-2 -right-2 w-28 md:w-40" },
        ]}
      />

      <header className="relative mx-auto w-full max-w-7xl px-4 py-5 lg:px-6">
        <Logo />
      </header>

      <section className="relative flex flex-1 items-center justify-center px-4 pb-24 text-center">
        <div className="mx-auto max-w-lg">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-destructive/10 text-destructive">
            <ShieldAlert className="size-8" />
          </span>
          <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Access denied
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Your account doesn&apos;t have permission to view this page. If you
            think this is a mistake, go back to your dashboard.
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
              <Link href={ROUTES.dashboard}>
                <LayoutDashboard className="size-4" />
                My dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
