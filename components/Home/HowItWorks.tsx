import { CreditCard, PackagePlus, Star, UserPlus } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/Motion/Reveal";
import { Card } from "@/components/ui/card";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const STEPS = [
  {
    icon: UserPlus,
    title: "Create your account",
    text: "Sign up as a buyer, or as a seller and get verified by our team.",
  },
  {
    icon: PackagePlus,
    title: "List or browse",
    text: "Post what you no longer need, or search thousands of pre-owned goods.",
  },
  {
    icon: CreditCard,
    title: "Pay securely",
    text: "Check out with Stripe. Your payment is verified on our server.",
  },
  {
    icon: Star,
    title: "Receive and review",
    text: "Confirm delivery, then rate the seller to help the community.",
  },
];

export default function HowItWorks() {
  return (
    <Section tone="soft">
      <SectionHeading
        center
        eyebrow="Simple by design"
        title="How Sell Away Goods works"
        description="Four steps from sign-up to a happy handover."
      />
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
              <h3 className="font-heading text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
