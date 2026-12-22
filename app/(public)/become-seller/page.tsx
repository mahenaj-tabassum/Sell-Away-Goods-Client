import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BadgeCheck, FileCheck2, PackagePlus, UserPlus } from "lucide-react";
import BecomeSellerArt from "@/components/illustrations/BecomeSellerArt";
import CtaSection from "@/components/Home/CtaSection";
import { RevealGroup, RevealItem } from "@/components/Motion/Reveal";
import PageContainer from "@/components/Shared/PageContainer";
import PageHeader from "@/components/Shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ctaClass, outlineCtaClass } from "@/lib/button-styles";
import { ROUTES } from "@/lib/constants";
import { getCurrentUser } from "@/lib/server-user";

export const metadata: Metadata = { title: "Become a seller" };

const STEPS = [
  {
    icon: UserPlus,
    title: "Create an account",
    text: "Register, choosing “I want to Sell”, or apply from your dashboard.",
  },
  {
    icon: FileCheck2,
    title: "Submit your details",
    text: "Share your business name, a short description and an ID document.",
  },
  {
    icon: BadgeCheck,
    title: "Get approved",
    text: "An admin reviews your application and notifies you of the decision.",
  },
  {
    icon: PackagePlus,
    title: "Start listing",
    text: "Create listings, ship orders and build your seller rating.",
  },
];

export default async function BecomeSellerPage() {
  const user = await getCurrentUser();

  // logged in: skip the pitch
  if (user) {
    if (user.role === "admin") redirect(ROUTES.dashboardAdmin);
    if (user.role === "seller" && user.sellerStatus === "approved")
      redirect(ROUTES.dashboardSeller);
    redirect(ROUTES.becomeSellerForm);
  }

  return (
    <>
      <PageContainer className="space-y-12">
        <PageHeader
          variant="band"
          title="Sell what you no longer need"
          description="Join as a verified seller and reach buyers across the community, with secure payments and no chaos."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Become a seller" },
          ]}
          art={<BecomeSellerArt />}
          actions={
            <>
              <Button asChild size="lg" className={ctaClass}>
                <Link href={ROUTES.register}>Create seller account</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className={outlineCtaClass}
              >
                <Link
                  href={`${ROUTES.login}?redirect=${encodeURIComponent(ROUTES.becomeSellerForm)}`}
                >
                  I already have an account
                </Link>
              </Button>
            </>
          }
        />

        <section className="space-y-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            How selling works
          </h2>
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <RevealItem key={title} className="h-full">
                <Card className="h-full gap-3 p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary">
                      <Icon className="size-6" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-heading text-4xl font-bold text-primary/20"
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      </PageContainer>
      <CtaSection />
    </>
  );
}
