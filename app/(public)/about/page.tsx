import type { Metadata } from "next";
import { Eye, Recycle, ShieldCheck, Target, Users } from "lucide-react";
import AboutArt from "@/components/illustrations/AboutArt";
import CtaSection from "@/components/Home/CtaSection";
import { Reveal, RevealGroup, RevealItem } from "@/components/Motion/Reveal";
import PageContainer from "@/components/Shared/PageContainer";
import PageHeader from "@/components/Shared/PageHeader";
import { Card } from "@/components/ui/card";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = { title: "About us" };

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Trust first",
    text: "Sellers are verified and listings are reviewed before anyone sees them.",
  },
  {
    icon: Eye,
    title: "Transparency",
    text: "Clear conditions, honest prices and reviews from real buyers.",
  },
  {
    icon: Recycle,
    title: "Second life",
    text: "Every item that finds a new home is one less thing thrown away.",
  },
  {
    icon: Users,
    title: "Community",
    text: "A local marketplace built around neighbours, not anonymous strangers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageContainer className="space-y-14">
        <PageHeader
          variant="band"
          title={`About ${SITE.name}`}
          description="A trusted home for pre-owned goods, built for our community."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
          art={<AboutArt />}
        />

        <Reveal className="mx-auto max-w-3xl space-y-4 text-pretty text-lg leading-relaxed">
          <h2 className="text-3xl font-bold tracking-tight">Our story</h2>
          <p className="text-muted-foreground">
            Buying second-hand used to mean scrolling through chaotic social
            media groups, guessing who to trust and paying with cash or risky
            transfers. We built {SITE.name} to fix that.
          </p>
          <p className="text-muted-foreground">
            Here, every seller is verified by an admin, every listing is
            moderated, payments go through a secure gateway and every review
            comes from a real buyer. You get one organised place to search,
            compare and buy with confidence.
          </p>
        </Reveal>

        <RevealGroup className="grid gap-5 md:grid-cols-2">
          {[
            {
              icon: Target,
              title: "Our mission",
              text: "Make buying and selling pre-owned goods safe, simple and affordable for everyone in our community.",
            },
            {
              icon: Eye,
              title: "Our vision",
              text: "A marketplace where nothing useful goes to waste and every transaction is one you can trust.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <RevealItem key={title} className="h-full">
              <Card className="h-full gap-3 p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="font-heading text-xl font-semibold">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>

        <section className="space-y-6">
          <Reveal>
            <h2 className="text-center text-3xl font-bold tracking-tight">
              What we stand for
            </h2>
          </Reveal>
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title} className="h-full">
                <Card className="h-full gap-3 p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary">
                    <Icon className="size-5" />
                  </span>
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
