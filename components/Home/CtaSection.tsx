import Link from "next/link";
import DotGrid from "@/components/illustrations/DotGrid";
import SellCtaArt from "@/components/illustrations/SellCtaArt";
import { Reveal } from "@/components/Motion/Reveal";
import { Button } from "@/components/ui/button";
import { ctaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";

export default function CtaSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative isolate flex flex-col items-center gap-8 overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 md:flex-row md:justify-between">
            <DotGrid className="inset-0 -z-10 size-full text-primary-foreground/20" />
            <div className="max-w-xl space-y-4 text-center md:text-left">
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Got things you no longer need? Turn them into cash.
              </h2>
              <p className="text-pretty text-primary-foreground/80">
                List your first item in minutes. Our team verifies sellers and
                reviews every listing, so buyers trust you from day one.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2 md:justify-start">
                <Button asChild size="lg" className={ctaClass}>
                  <Link href={ROUTES.becomeSeller}>Start Selling</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-xl border-primary-foreground/50 bg-transparent px-7 text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Link href={ROUTES.browse}>Explore Listings</Link>
                </Button>
              </div>
            </div>
            <div className="hidden w-56 shrink-0 md:block lg:w-64">
              <SellCtaArt />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
